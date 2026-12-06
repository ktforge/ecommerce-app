// turns 49.99 into "$49.99", always with two decimals
const dollars = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export function formatPrice(amount) {
  return dollars.format(amount);
}
