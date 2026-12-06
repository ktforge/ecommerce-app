import { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { apiFetch } from "../api.js";
import { formatDate, formatPrice } from "../utils/format.js";
import "./Orders.css";

function OrderDetail() {
  const { id } = useParams();
  const location = useLocation();
  // checkout sends justPaid along, a normal visit from the list doesn't
  const justPaid = location.state?.justPaid;

  const [order, setOrder] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;
    apiFetch(`/orders/${id}`)
      .then((data) => {
        if (!ignore) setOrder(data);
      })
      .catch((err) => {
        // "Order not found" or "Not your order" from the api
        if (!ignore) setError(err.message);
      });
    return () => {
      ignore = true;
    };
  }, [id]);

  if (error) {
    return (
      <div className="orders__empty">
        <h1>{error}</h1>
        <Link to="/orders">Back to orders</Link>
      </div>
    );
  }

  if (!order) return <div className="orders__loading" />;

  return (
    <div className="order">
      {justPaid && (
        <p className="order__thanks">Thanks! Your payment went through.</p>
      )}

      <div className="order__title">
        <h1>Order #{order.id}</h1>
        <span className={`status status--${order.status}`}>{order.status}</span>
      </div>
      <p className="order__date">Placed {formatDate(order.created_at)}</p>

      <ul className="order__items">
        {order.items.map((item) => (
          <li key={item.product_id} className="order__item">
            <img src={item.image_url} alt={item.name} width="64" height="48" />
            <div>
              <Link to={`/products/${item.product_id}`}>{item.name}</Link>
              {/* the price saved at checkout, even if the product costs more now */}
              <span>
                {item.quantity} x {formatPrice(item.price)}
              </span>
            </div>
            <strong>{formatPrice(item.price * item.quantity)}</strong>
          </li>
        ))}
      </ul>

      <div className="order__total">
        <span>Total paid</span>
        <strong>{formatPrice(order.total)}</strong>
      </div>

      <Link to="/orders" className="order__back">
        &lt; Back to orders
      </Link>
    </div>
  );
}

export default OrderDetail;
