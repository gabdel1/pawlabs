"""The fireworks number for a breed, worded as a Facebook reply.

    python3 scripts/breed-reply.py corgi "german shep"     every match
    python3 scripts/breed-reply.py                         all of them

A breed that is not found had fewer than 50 dogs in the survey: say so, never estimate.
"""
import json, pathlib, sys

data = json.loads((pathlib.Path(__file__).parent.parent / 'src/data/firework-fear.json').read_text())
rows = data['breeds']
SAYS = {'above': 'clearly above', 'below': 'clearly below'}


def reply(b):
    pct = round(100 * b['often'] / b['dogs'])
    text = f"{b['name']}: {b['often']} of {b['dogs']} were often afraid of fireworks, about {pct}%. For all dogs it was 26%"
    if b['mark'] in SAYS:
        return f"{text}, so that is {SAYS[b['mark']]} average."
    return text + (', so about average.' if abs(pct - 26) <= 3 else '. With this few dogs, that gap could be chance.')


for word in sys.argv[1:] or ['']:
    found = [b for b in rows if word.lower() in b['name'].lower()]
    print('\n'.join(map(reply, found)) or f'{word}: fewer than 50 dogs in the survey, so no figure')
m = data['mixed']
print(f"(Mixed breeds: {m['often']} of {m['dogs']} were often afraid, about {round(100 * m['often'] / m['dogs'])}%)")
