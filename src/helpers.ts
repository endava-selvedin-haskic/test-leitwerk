export function encodeName(name: string): string {
  return Buffer.from(name).toString('base64');
}