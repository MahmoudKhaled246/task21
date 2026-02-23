let priceInput = document.querySelector("#price");
let discountInput = document.querySelector("#discount");
let priceAfterInput = document.querySelector("#priceAfter");

let inch = document.querySelector("#number");
let resultPara = document.querySelector(".result");

function calcDiscount() {
  let price = +priceInput.value;
  let discount = +(discountInput.value / 100) * price;
  let priceAfter = price - discount;
  priceAfterInput.value = priceAfter;
}

function calcInches() {
  let meter = inch.value * 0.0254;

  resultPara.innerText = meter;
}
