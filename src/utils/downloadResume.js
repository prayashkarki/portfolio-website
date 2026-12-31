export function downloadResume() {
  const link = document.createElement('a');
  link.href = '/prayash.pdf';
  link.download = 'prayash.pdf';
  document.body.appendChild(link);
  link.click();
  link.remove();
}
