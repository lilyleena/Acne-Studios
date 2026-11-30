const cartItemsContainer = document.querySelector("#cartItems");
const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const renderCart = () => {
  const items = window.CartStore.getItems();
  const itemCount = items.reduce((count, item) => count + item.quantity, 0);
  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );
  const shipping = itemCount > 0 ? 5 : 0;

  cartItemsContainer.replaceChildren();
  document.querySelector("#itemsCount").textContent =
    `${itemCount} ${itemCount === 1 ? "Item" : "Items"}`;
  document.querySelector("#itemsLabel").textContent = `ITEMS ${itemCount}`;
  document.querySelector("#itemsTotal").textContent = currency.format(subtotal);
  document.querySelector("#shippingDetails").textContent =
    `Standard Delivery - ${currency.format(shipping)}`;
  document.querySelector("#shippingTotal").textContent = currency.format(shipping);
  document.querySelector("#totalPrice").textContent =
    currency.format(subtotal + shipping);

  if (items.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.className = "cart-empty";
    emptyMessage.textContent = "Your cart is empty.";
    cartItemsContainer.append(emptyMessage);
    return;
  }

  items.forEach((item, itemIndex) => {
    const row = document.createElement("article");
    row.className = "cart-item";

    const imageWrap = document.createElement("div");
    imageWrap.className = "item-image";
    const image = document.createElement("img");
    image.src = item.image;
    image.alt = item.name;
    imageWrap.append(image);

    const details = document.createElement("div");
    details.className = "item-details";
    const name = document.createElement("div");
    name.className = "item-name";
    name.textContent = item.name;
    details.append(name);

    const quantityControls = document.createElement("div");
    quantityControls.className = "quantity-controls";
    quantityControls.append(
      createQuantityButton("decrease", itemIndex, "−", `Decrease ${item.name} quantity`),
    );
    const quantity = document.createElement("span");
    quantity.className = "quantity";
    quantity.textContent = item.quantity;
    quantityControls.append(quantity);
    quantityControls.append(
      createQuantityButton("increase", itemIndex, "+", `Increase ${item.name} quantity`),
    );

    const price = document.createElement("div");
    price.className = "item-price";
    price.textContent = currency.format(item.price * item.quantity);

    const removeButton = document.createElement("button");
    removeButton.className = "remove-btn";
    removeButton.type = "button";
    removeButton.dataset.action = "remove";
    removeButton.dataset.itemIndex = itemIndex;
    removeButton.setAttribute("aria-label", `Remove ${item.name} from cart`);
    removeButton.textContent = "×";

    row.append(imageWrap, details, quantityControls, price, removeButton);
    cartItemsContainer.append(row);
  });
};

const createQuantityButton = (action, itemIndex, label, ariaLabel) => {
  const button = document.createElement("button");
  button.className = "qty-btn";
  button.type = "button";
  button.dataset.action = action;
  button.dataset.itemIndex = itemIndex;
  button.setAttribute("aria-label", ariaLabel);
  button.textContent = label;
  return button;
};

cartItemsContainer.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;

  const item = window.CartStore.getItems()[Number(button.dataset.itemIndex)];
  if (!item) return;

  if (button.dataset.action === "remove") {
    window.CartStore.removeItem(item.id);
  } else {
    const adjustment = button.dataset.action === "increase" ? 1 : -1;
    window.CartStore.updateQuantity(item.id, item.quantity + adjustment);
  }
});

window.addEventListener("cartchange", renderCart);
window.addEventListener("storage", renderCart);
renderCart();