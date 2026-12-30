const filters = document.querySelectorAll('[role="group"] button');
const cards = document.querySelectorAll('.product-card');
const list = document.querySelector('#product-list');
const cartCount = document.querySelector('#cart-count');
const cart = {}; // product id -> quantity

filters.forEach(button => button.addEventListener('click', () => {
  const selected = button.dataset.category;
  filters.forEach(b => b.setAttribute('aria-pressed', b === button));
  cards.forEach(card => {
    card.hidden = selected !== 'all' && card.dataset.category !== selected;
  });
}));

cards.forEach(card => {
  if (Number(card.dataset.stock) === 0) {
    card.querySelector('.stock').textContent = 'Out of stock';
    card.querySelectorAll('button').forEach(b => b.disabled = true);
  }
});

list.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;

  const card = button.closest('.product-card');
  const output = card.querySelector('.count');
  const stock = Number(card.dataset.stock);
  let quantity = Number(output.textContent);

  if (button.matches('.increase')) output.textContent = Math.min(quantity + 1, stock);
  if (button.matches('.decrease')) output.textContent = Math.max(quantity - 1, 1);

  if (button.matches('.add-to-cart')) {
    const id = card.dataset.id;
    cart[id] = Math.min((cart[id] || 0) + quantity, stock);
    cartCount.textContent = Object.values(cart).reduce((sum, n) => sum + n, 0);
  }
});