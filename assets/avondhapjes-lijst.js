const shoppingItems = document.querySelectorAll('#boodschappenlijst input[type="checkbox"]');

for (const item of shoppingItems) {
  const key = 'foodblog:avondhapjes:' + item.value;
  try {
    item.checked = localStorage.getItem(key) === '1';
  } catch {
    // De lijst werkt ook wanneer de browser opslag blokkeert.
  }
  item.addEventListener('change', () => {
    try {
      if (item.checked) localStorage.setItem(key, '1');
      else localStorage.removeItem(key);
    } catch {
      // De huidige keuze blijft in het vakje zichtbaar.
    }
  });
}
