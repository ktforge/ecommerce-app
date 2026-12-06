import { useCallback, useEffect, useState } from "react";
import { apiFetch } from "../api.js";
import { useAuth } from "./auth.js";
import { CartContext } from "./cart.js";

function CartProvider({ children }) {
  const { user } = useAuth();
  const [cart, setCart] = useState(null);

  // loads the cart whenever someone logs in, or a different user does
  useEffect(() => {
    if (!user) return;
    let ignore = false;
    apiFetch("/cart")
      .then((data) => {
        if (!ignore) setCart(data);
      })
      .catch(() => {
        if (!ignore) setCart(null);
      });
    return () => {
      ignore = true;
    };
  }, [user]);

  // logged out users never see an old cart, even before the effect runs
  const current = user ? cart : null;

  // adding needs a cart id, so make the cart first if there isn't one yet
  const addItem = useCallback(async (productId, quantity) => {
    const { id } = await apiFetch("/cart", { method: "POST" });
    const updated = await apiFetch(`/cart/${id}`, {
      method: "POST",
      body: JSON.stringify({ productId, quantity }),
    });
    setCart(updated);
  }, []);

  const updateItem = useCallback(
    async (productId, quantity) => {
      const updated = await apiFetch(`/cart/${cart.id}/items/${productId}`, {
        method: "PUT",
        body: JSON.stringify({ quantity }),
      });
      setCart(updated);
    },
    [cart],
  );

  const removeItem = useCallback(
    async (productId) => {
      const updated = await apiFetch(`/cart/${cart.id}/items/${productId}`, {
        method: "DELETE",
      });
      setCart(updated);
    },
    [cart],
  );

  // total number of things in the cart, for the badge in the header
  const count = current
    ? current.items.reduce((sum, item) => sum + item.quantity, 0)
    : 0;

  return (
    <CartContext.Provider
      value={{ cart: current, count, addItem, updateItem, removeItem, setCart }}
    >
      {children}
    </CartContext.Provider>
  );
}

export default CartProvider;
