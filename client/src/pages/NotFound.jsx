import { Link } from "react-router-dom";

// shows for any url that doesn't match a route
function NotFound() {
  return (
    <>
      <h1>Page not found</h1>
      <Link to="/">Back to products</Link>
    </>
  );
}

export default NotFound;
