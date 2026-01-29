let itemPrice = + prompt("please enter item price");

let shipping = 0;
let discount = 0;
let discountValue = 0;
let vat = 0;
let coast = 0;
let totalPrice = 0;
let price = 0;
let quantity = 0;

if (itemPrice > 0) {
  quantity = +prompt("please enter item quantity");
  price = itemPrice * quantity;
  console.log(" ItemPrice x Quantity " + price);
  if (price >= 1000) {
    shipping = 0;
    console.log(" Shipping Value " + shipping);
    let coupon = confirm("Do you have coupon");
    if (coupon == true) {
      discount = +prompt("Please enter your coupon discount ?");
      discountValue = (discount / 100) * price;
      console.log(" Discount value is " + discountValue);
      coast = price - discountValue;
      console.log(" price after discount " + coast);
      vat = (14 / 100) * coast;
      totalPrice = coast + vat;
      console.log("Total Price " + totalPrice);
    } else {
      vat = (14 / 100) * price;
      totalPrice = price + vat;
      console.log("Total Price " + totalPrice);
    }
  } else {
    shipping = 60;
    price = price + shipping;
    console.log(" Shipping Value " + shipping);
    let coupon = confirm("Do you have coupon");
    if (coupon == true) {
      discount = +prompt("Please enter your coupon discount ?");
      discountValue = (discount / 100) * price;
      console.log(" Discount value is " + discountValue);
      coast = price - discountValue;
      console.log(" price after discount " + coast);
      vat = (14 / 100) * coast;
      totalPrice = coast + vat;
      console.log("Total Price " + totalPrice);
    } else {
      vat = (14 / 100) * price;
      totalPrice = price + vat;
      console.log("Total Price " + totalPrice);
    }
  }
} else {
  console.log("There is no value of item or quantity");
}
