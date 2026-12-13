export interface SelectTitleOption<T> {
  title: T;
  value: string;
}

/** The value of the option a Select shows when nothing else applies. */
export const DEFAULT_OPTION_VALUE = "";

/**
 * Resolves what a Select displays:
 * 1. the title of the option matching `value`;
 * 2. otherwise the placeholder, when one is given;
 * 3. otherwise the title of the default option (valued `""`), if any.
 *
 * `""` is a valid option value, so presence is tested rather than truthiness.
 * A truthiness check would make an option valued "" impossible to display as
 * selected, silently showing the placeholder in its place.
 */
export function getSelectTitle<T, P>(
  value: string | undefined | null,
  options: SelectTitleOption<T>[] | Readonly<SelectTitleOption<T>[]> = [],
  placeholder?: P,
): T | P | undefined {
  if (value !== undefined && value !== null) {
    const option = options.find((option) => option.value === value);
    if (option) {
      return option.title;
    }
  }
  if (placeholder !== undefined) {
    return placeholder;
  }
  return options.find((option) => option.value === DEFAULT_OPTION_VALUE)?.title;
}
