//Upon opening the website, a visitor receives a prompt to enter a list of comma-separated froyo flavors. They type vanilla,vanilla,vanilla,strawberry,coffee,coffee. In the browser console, they are able to see how many of each flavor they have ordered. In this case, they observe that they have ordered three vanilla, two coffee, and one strawberry.

const usersOrder = prompt(
  "Please place your order...",
  "vanilla, chocolate, chocolate, strawberry, mango, birthday cake"
);

const flavors = usersOrder.split(",");
console.log(usersOrder);
console.log(flavors);

const orders = {};
for (let i = 0; i < flavors.length; i++) {
  if (!(flavors[i] in orders)) {
    orders[flavors[i]] = 1;
  } else {
    orders[flavors[i]] += 1;
  }
}
console.log(orders);
