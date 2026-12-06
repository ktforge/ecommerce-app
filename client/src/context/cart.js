import { createContext, useContext } from "react";

// holds the current cart so the header, product page, and cart page all agree
export const CartContext = createContext(null);

export function useCart() {
  return useContext(CartContext);
}
