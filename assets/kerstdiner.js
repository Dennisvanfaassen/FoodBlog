const servingTools = document.querySelector('.serving-tools');
const portions = document.getElementById('porties');
const ingredients = document.querySelectorAll('[data-three][data-four]');
const counts = document.querySelectorAll('[data-count]');

function updatePortions() {
  const count = portions.querySelector('input:checked').value;
  const amount = count === '3' ? 'three' : 'four';
  for (const ingredient of ingredients) {
    ingredient.textContent = ingredient.dataset[amount];
  }
  for (const label of counts) {
    label.textContent = count;
  }
}

portions.addEventListener('change', updatePortions);
window.addEventListener('pageshow', updatePortions);
updatePortions();
servingTools.hidden = false;
