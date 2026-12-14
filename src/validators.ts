/**
 * Validates if the given name is 50 characters or less.
 * @param name - The name to validate.
 * @returns True if the name is valid; otherwise, false.
 */
export function isValidName(name: string): boolean {
  return name.length <= 50;
}