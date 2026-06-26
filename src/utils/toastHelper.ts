/**
 * Simple global utility to trigger animated Toast notifications on user actions.
 * Decouples feedback presentation from page logic.
 */
export function showToast(message: string, type: 'success' | 'info' | 'warning' = 'success') {
  const event = new CustomEvent('promopulse-toast', {
    detail: { message, type }
  });
  window.dispatchEvent(event);
}
