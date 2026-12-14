/**
 * Encodes the given name into a base64 string.
 * @param name - The name to encode.
 * @returns The base64 encoded string of the name.
 */
export function encodeName(name: string): string {
  return Buffer.from(name).toString('base64');
}