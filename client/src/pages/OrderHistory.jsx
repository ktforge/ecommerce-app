import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiFetch } from "../api.js";
import { formatDate, formatPrice } from "../utils/format.js";
import "./Orders.css";

function OrderHistory() {
  const [orders, setOrders] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;
    apiFetch("/orders")
      .then((data) => {
        if (!ignore) setOrders(data);
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      });
    return () => {
      ignore = true;
    };
  }, []);

  if (error) {
    return (
      <div className="orders__empty">
        <h1>Couldn't load your orders</h1>
        <p>{error}</p>
      </div>
    );
  }

  if (!orders) return <div className="orders__loading" />;

  if (orders.length === 0) {
    return (
      <div className="orders__empty">
        <h1>No orders yet</h1>
        <p>Once you check out, your orders show up here.</p>
        <Link to="/" className="button">
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <div className="orders">
      <h1>Your orders</h1>

      <div className="orders__head" aria-hidden="true">
        <span>Order</span>
        <span>Date</span>
        <span>Items</span>
        <span>Total</span>
        <span>Status</span>
      </div>

      <ul className="orders__list">
        {orders.map((order) => (
          <li key={order.id}>
            {/* the whole row opens the order */}
            <Link to={`/orders/${order.id}`} className="orders__row">
              <span className="orders__id">#{order.id}</span>
              <span>{formatDate(order.created_at)}</span>
              <span>{order.item_count}</span>
              <strong>{formatPrice(order.total)}</strong>
              <span className={`status status--${order.status}`}>
                {order.status}
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <p className="orders__note">
        Newest first. Click an order to see what's in it.
      </p>
    </div>
  );
}

export default OrderHistory;
