export function formatTime(seconds) {
  const total = Number(seconds) || 0;
  if (total <= 0) return '0s';
  const minutes = Math.floor(total / 60);
  const remainingSeconds = total % 60;
  return [minutes ? `${minutes}m` : null, `${remainingSeconds}s`].filter(Boolean).join(' ');
}
