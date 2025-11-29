export function sanitizeFilename(ext: string) {
  return ext.replace(/[^a-zA-Z0-9.]/g, '');
}