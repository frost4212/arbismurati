export function calculateScrollProgress(
  scrollTop: number,
  scrollHeight: number,
  clientHeight: number,
) {
  const available = scrollHeight - clientHeight;
  if (available <= 0) return 0;

  return Math.min(100, Math.max(0, Math.round((scrollTop / available) * 100)));
}
