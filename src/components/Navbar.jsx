import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ padding: 10, background: "#ddd" }}>
      <Link to="/">Produits</Link> |{" "}
      <Link to="/create">Ajouter</Link>
    </nav>
  );
}
