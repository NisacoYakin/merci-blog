document.addEventListener('DOMContentLoaded',()=>{
  // Minimal JS placeholder
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();
});
