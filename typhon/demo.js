// A fictional, local-only illustration. No Typhon connection, storage, or network requests.
const fill = document.getElementById('demo-fill');
const reset = document.getElementById('demo-reset');
fill.addEventListener('click', () => {
  document.getElementById('demo-semester').textContent = 'Sample semester';
  document.getElementById('demo-course').textContent = 'Sample course';
  document.getElementById('demo-check').checked = true;
  document.getElementById('demo-status').textContent = 'Filled. Your turn to review the entry.';
  fill.disabled = true;
  reset.hidden = false;
});
reset.addEventListener('click', () => {
  document.getElementById('demo-semester').textContent = 'Not filled';
  document.getElementById('demo-course').textContent = 'Not filled';
  document.getElementById('demo-check').checked = false;
  document.getElementById('demo-status').textContent = 'This example stays on this page.';
  fill.disabled = false;
  reset.hidden = true;
  fill.focus();
});
