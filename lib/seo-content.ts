export function isDemonstrationContent(...values: Array<string | null | undefined>) {
  return values.some((value) => value?.trim().toLowerCase().match(/^(qa|test|demo)(?:[-_\s]|$)/));
}
