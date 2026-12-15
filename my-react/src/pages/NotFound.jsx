import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="home">
      <h1>404: page not found</h1>
      <p>That page does not exist. <Link to="/">Go back home</Link>.</p>
    </div>
  );
}
