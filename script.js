const roastRange = document.querySelector("#roastRange");
const roastCopy = document.querySelector("#roastCopy");
const cartDialog = document.querySelector("#cartDialog");
const cartTitle = document.querySelector("#cartTitle");
const cartPrice = document.querySelector("#cartPrice");
const checkoutButton = document.querySelector("#checkoutButton");
const checkoutMessage = document.querySelector("#checkoutMessage");
const buyButtons = [...document.querySelectorAll(".buy-button")];

const roastLines = {
  1: 'Level 1: "My aunt noticed something was different."',
  2: 'Level 2: "The table next to you starts whispering."',
  3: 'Level 3: "A bridesmaid asks for the backstory."',
  4: 'Level 4: "The bartender remembers your jacket before your name."',
  5: 'Level 5: "People assume you are either famous or banned from somewhere."'
};

function money(value) {
  return Number(value).toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2
  });
}

roastRange.addEventListener("input", () => {
  roastCopy.textContent = roastLines[roastRange.value];
});

buyButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".product-card");
    const product = card.dataset.product;
    const price = card.dataset.price;

    cartTitle.textContent = `${product} is in your cart.`;
    cartPrice.textContent = money(price);
    checkoutMessage.textContent = "Demo checkout for now. Replace with Shopify, Stripe, or your preferred payment setup when ready.";

    if (cartDialog.showModal) {
      cartDialog.showModal();
      return;
    }

    cartDialog.setAttribute("open", "");
  });
});

checkoutButton.addEventListener("click", () => {
  checkoutMessage.textContent = "Request captured. In the real version, this is where payment and order intake go live.";
});
