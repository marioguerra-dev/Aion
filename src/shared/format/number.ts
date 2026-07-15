/** e.g. pt-BR: "1.250,5" — en-US: "1,250.5" */
export function formatNumber(value: number, locale: string): string {
  return new Intl.NumberFormat(locale).format(value);
}
