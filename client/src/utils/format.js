// turns 49.99 into "$49.99", always with two decimals
const dollars = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export function formatPrice(amount) {
  return dollars.format(amount);
}

// turns a database timestamp into "Dec 5, 2026"
const shortDate = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
});

export function formatDate(value) {
  return shortDate.format(new Date(value));
}
