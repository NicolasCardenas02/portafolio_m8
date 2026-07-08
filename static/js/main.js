document.querySelectorAll(".cart-quantity-form").forEach((form) => {
  const input = form.querySelector(".cart-quantity-input");
  const checkoutButton = document.querySelector("#confirmar-compra-btn");
  let submitTimer;

  if (!input) {
    return;
  }

  const submitQuantity = () => {
    const value = Number(input.value);
    const min = Number(input.min || 1);
    const max = Number(input.max || value);

    if (!Number.isFinite(value) || value < min || value > max) {
      if (checkoutButton && value > max) {
        checkoutButton.disabled = true;
        checkoutButton.textContent = "Stock insuficiente";
        input.classList.add("is-invalid");
      }
      return;
    }

    if (form.dataset.submitting === "true") {
      return;
    }

    form.dataset.submitting = "true";
    form.requestSubmit();
  };

  const scheduleSubmit = () => {
    window.clearTimeout(submitTimer);

    const value = Number(input.value);
    const max = Number(input.max || value);

    if (checkoutButton && Number.isFinite(value) && value > max) {
      checkoutButton.disabled = true;
      checkoutButton.textContent = "Stock insuficiente";
      input.classList.add("is-invalid");
      return;
    }

    input.classList.remove("is-invalid");

    if (checkoutButton) {
      checkoutButton.disabled = true;
      checkoutButton.textContent = "Actualizando carrito...";
    }

    submitTimer = window.setTimeout(() => {
      submitQuantity();
    }, 600);
  };

  input.addEventListener("input", scheduleSubmit);
  input.addEventListener("change", submitQuantity);
});
