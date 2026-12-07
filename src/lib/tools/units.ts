/**
 * The lb/kg and oz/g switches on the calculators.
 *
 * Changing the unit converts the number already typed, and only then tells the
 * page to recalculate. The order matters. The switches used to be checkboxes
 * with the recalculation on `input` and the conversion on `change`; browsers
 * fire `input` first, so a 30 lb dog was worked out as a 30 kg one while the
 * box showed 13.6 — on the chocolate calculator, less than half the real dose.
 */

/** Read-only view of a switch. */
export interface UnitSwitch {
  metric: () => boolean;
}

/** Pounds in the US and Canada (and where the browser does not say), kilograms elsewhere. */
export function prefersMetric(language: string): boolean {
  const [lang, ...rest] = language.split('-');
  const region = rest.find((part) => /^[A-Za-z]{2}$/.test(part))?.toUpperCase();
  if (region) return region !== 'US' && region !== 'CA';
  return lang !== 'en';
}

export function convertUnit(value: number, toMetric: boolean, metricPerImperial: number, digits: number): number {
  const converted = toMetric ? value * metricPerImperial : value / metricPerImperial;
  const scale = 10 ** digits;
  return Math.round(converted * scale) / scale;
}

/**
 * @param name              the radio group's name, as given to UnitSwitch.astro
 * @param metricPerImperial e.g. kilograms in a pound
 * @param onChange          runs after the typed value has been converted
 */
export function bindUnitSwitch(
  input: HTMLInputElement,
  name: string,
  metricPerImperial: number,
  digits: number,
  onChange: () => void,
): UnitSwitch {
  const radio = (value: string) => document.querySelector<HTMLInputElement>(`input[name="${name}"][value="${value}"]`)!;
  const metric = radio('metric');
  const imperial = radio('imperial');

  const convert = (toMetric: boolean) => {
    const current = Number(input.value);
    if (Number.isFinite(current) && current > 0) {
      input.value = String(convertUnit(current, toMetric, metricPerImperial, digits));
    }
  };

  metric.addEventListener('change', () => { convert(true); onChange(); });
  imperial.addEventListener('change', () => { convert(false); onChange(); });

  if (!metric.checked && prefersMetric(navigator.language || 'en-US')) {
    metric.checked = true;
    convert(true);
  }
  return { metric: () => metric.checked };
}

export const KG_PER_LB = 1 / 2.20462;
export const G_PER_OZ = 1 / 0.035274;
