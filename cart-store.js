(() => {
  const storageKey = "acne-studios-cart";

  const getItems = () => {
    try {
      const items = JSON.parse(localStorage.getItem(storageKey) || "[]");
      return Array.isArray(items) ? items : [];
    } catch {
      return [];
    }
  };

  const saveItems = (items) => {
    localStorage.setItem(storageKey, JSON.stringify(items));
    window.dispatchEvent(new Event("cartchange"));
  };

  window.CartStore = {
    getItems,
    addItem(product) {
      const items = getItems();
      const existing = items.find((item) => item.id === product.id);
      if (existing) {
        existing.quantity += 1;
      } else {
        items.push({ ...product, quantity: 1 });
      }
      saveItems(items);
      return items;
    },
    updateQuantity(id, quantity) {
      const items = getItems();
      const item = items.find((entry) => entry.id === id);
      if (item) item.quantity = Math.max(1, quantity);
      saveItems(items);
    },
    removeItem(id) {
      saveItems(getItems().filter((item) => item.id !== id));
    },
  };
})();