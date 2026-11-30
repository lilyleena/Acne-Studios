document.addEventListener("click", (event) => {
  const trigger = event.target.closest(".product-info .cart");
  if (!trigger) return;

  event.preventDefault();

  const product = trigger.closest(".product-card");
  const sourceImage = product.querySelector(".product-image img");
  const title = product.querySelector(".product-title").textContent.trim();
  const price = product.querySelector(".product-price").textContent.trim();
  const overlay = document.createElement("div");

  overlay.className = "product-detail-overlay";
  overlay.innerHTML = `
        <section class="product-detail-dialog" role="dialog" aria-modal="true" aria-labelledby="product-detail-title">
            <button class="product-detail-close" type="button" aria-label="Close product details">&times;</button>
            <img class="product-detail-image">
            <div class="product-detail-content">
                <p class="product-detail-label">PRODUCT DETAILS</p>
                <h2 class="product-detail-title" id="product-detail-title"></h2>
                <p class="product-detail-price"></p>
              <button class="product-detail-add" type="button">Add to Cart</button>
              <p class="product-detail-feedback" role="status" aria-live="polite"></p>
            </div>
        </section>
    `;

  const image = overlay.querySelector(".product-detail-image");
  image.src = sourceImage.src;
  image.alt = sourceImage.alt;
  overlay.querySelector(".product-detail-title").textContent = title;
  overlay.querySelector(".product-detail-price").textContent = price;
  overlay.querySelector(".product-detail-add").addEventListener("click", () => {
    window.CartStore.addItem({
      id: `${sourceImage.getAttribute("src")}|${title}`,
      name: title,
      image: sourceImage.getAttribute("src"),
      price: Number(price.replace(/[^\d.]/g, "")),
    });
    window.location.href = "cart.html";
  });

  const previousOverflow = document.body.style.overflow;
  const closeDialog = () => {
    overlay.remove();
    document.body.style.overflow = previousOverflow;
    document.removeEventListener("keydown", handleKeydown);
    trigger.focus();
  };
  const handleKeydown = (keyboardEvent) => {
    if (keyboardEvent.key === "Escape") closeDialog();
  };

  overlay.addEventListener("click", (clickEvent) => {
    if (
      clickEvent.target === overlay ||
      clickEvent.target.closest(".product-detail-close")
    ) {
      closeDialog();
    }
  });
  document.addEventListener("keydown", handleKeydown);
  document.body.style.overflow = "hidden";
  document.body.append(overlay);
  overlay.querySelector(".product-detail-close").focus();
});
