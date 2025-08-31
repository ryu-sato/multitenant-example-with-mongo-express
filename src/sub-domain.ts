const parseSubdomain = (host: string): { type: string; identifier: string } | null => {
  const parts = host.split('.');
  if (parts.length < 2) return null;
  // 例: tenant1.example.com → { type: 'tenant', identifier: 'tenant1' }
  return { type: 'tenant', identifier: parts[0] };
};

export {
    parseSubdomain,
}