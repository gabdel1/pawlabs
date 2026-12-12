#!/usr/bin/env python3
"""Upload one file to S3-compatible object storage, standard library only.

    python3 -I scripts/s3-upload.py <local file> <object key>

Settings come from the environment (scripts/backup.sh reads them from
cms/.env):

    BACKUP_S3_ENDPOINT    e.g. https://us-east-1.linodeobjects.com
    BACKUP_S3_REGION      e.g. us-east-1 (R2 uses "auto")
    BACKUP_S3_BUCKET
    BACKUP_S3_ACCESS_KEY
    BACKUP_S3_SECRET_KEY

Path-style URLs (endpoint/bucket/key) and AWS Signature V4 with an unsigned
payload over HTTPS, which Linode Object Storage, Backblaze B2, Cloudflare R2
and AWS S3 all accept. The file is streamed, not read into memory.
Old copies are not deleted here: set a lifecycle rule on the bucket
(expire after 30 days) instead.
"""
import datetime
import hashlib
import hmac
import http.client
import os
import sys
import urllib.parse


def need(name: str) -> str:
    value = os.environ.get(name, "").strip()
    if not value:
        sys.exit(f"s3-upload: {name} is not set")
    return value


def sign(key: bytes, msg: str) -> bytes:
    return hmac.new(key, msg.encode(), hashlib.sha256).digest()


def main() -> None:
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    path, key = sys.argv[1], sys.argv[2].lstrip("/")
    endpoint = urllib.parse.urlparse(need("BACKUP_S3_ENDPOINT"))
    if endpoint.scheme != "https":
        sys.exit("s3-upload: BACKUP_S3_ENDPOINT must start with https://")
    region = need("BACKUP_S3_REGION")
    bucket = need("BACKUP_S3_BUCKET")
    access = need("BACKUP_S3_ACCESS_KEY")
    secret = need("BACKUP_S3_SECRET_KEY")

    host = endpoint.netloc
    uri = "/" + "/".join(urllib.parse.quote(p, safe="-_.~") for p in [bucket, *key.split("/")])
    now = datetime.datetime.now(datetime.timezone.utc)
    amz_date = now.strftime("%Y%m%dT%H%M%SZ")
    day = now.strftime("%Y%m%d")
    payload_hash = "UNSIGNED-PAYLOAD"
    signed_headers = "host;x-amz-content-sha256;x-amz-date"
    canonical = "\n".join([
        "PUT", uri, "",
        f"host:{host}", f"x-amz-content-sha256:{payload_hash}", f"x-amz-date:{amz_date}", "",
        signed_headers, payload_hash,
    ])
    scope = f"{day}/{region}/s3/aws4_request"
    to_sign = "\n".join([
        "AWS4-HMAC-SHA256", amz_date, scope, hashlib.sha256(canonical.encode()).hexdigest(),
    ])
    k = sign(("AWS4" + secret).encode(), day)
    for part in (region, "s3", "aws4_request"):
        k = sign(k, part)
    signature = hmac.new(k, to_sign.encode(), hashlib.sha256).hexdigest()

    size = os.path.getsize(path)
    conn = http.client.HTTPSConnection(host, timeout=300)
    conn.putrequest("PUT", uri, skip_host=True, skip_accept_encoding=True)
    conn.putheader("Host", host)
    conn.putheader("x-amz-content-sha256", payload_hash)
    conn.putheader("x-amz-date", amz_date)
    conn.putheader("Content-Length", str(size))
    conn.putheader(
        "Authorization",
        f"AWS4-HMAC-SHA256 Credential={access}/{scope}, "
        f"SignedHeaders={signed_headers}, Signature={signature}",
    )
    conn.endheaders()
    with open(path, "rb") as fh:
        while chunk := fh.read(1024 * 1024):
            conn.send(chunk)
    resp = conn.getresponse()
    body = resp.read(500).decode(errors="replace")
    if not 200 <= resp.status < 300:
        sys.exit(f"s3-upload: {resp.status} {resp.reason}: {body}")
    print(f"s3-upload: {key} ({size} bytes) stored in {bucket}")


if __name__ == "__main__":
    main()
