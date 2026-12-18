/**
 * Opens a dialog as a modal. While one is open the page stops scrolling and
 * its scrollbar goes away, which would undo html's scrollbar offset in
 * globals.css, so this records the scrollbar's width for the page to keep.
 */
export function showModal(dialog: HTMLDialogElement | null) {
  if (!dialog) return;
  const root = document.documentElement;
  root.style.setProperty(
    "--scrollbar-width",
    `${window.innerWidth - root.clientWidth}px`,
  );
  dialog.showModal();
}
