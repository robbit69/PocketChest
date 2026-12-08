export const retrievalCodeHint = '4–32 位字母、数字、短横线或下划线，不区分大小写';
export function isValidRetrievalCode(code: string): boolean {
  return /^[A-Z0-9_-]{4,32}$/i.test(code.trim());
}

export function normalizeRetrievalCode(value: string): string {
  return isValidRetrievalCode(value) ? value.trim().toUpperCase() : '';
}

export function retrievalPath(code: string): string {
  return `/retrieve/?${new URLSearchParams({ code })}`;
}

export function parseRetrievalInput(input: string, origin: string): string {
  const code = normalizeRetrievalCode(input);
  if (code) return code;

  try {
    const url = new URL(input.trim());
    const supportedOrigin = url.origin === origin ||
      url.origin === 'https://p.yanrrd.com' || url.origin === 'https://p.justfr.org';
    if (!supportedOrigin || !/^\/retrieve\/?$/.test(url.pathname)) return '';
    const codes = url.searchParams.getAll('code');
    return codes.length === 1 ? normalizeRetrievalCode(codes[0]) : '';
  } catch {
    return '';
  }
}
