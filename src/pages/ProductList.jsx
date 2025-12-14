import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProducts, deleteProduct } from "../api";

export default function ProductList() {
  const [items, setItems] = useState([]);

  useEffect(function () {
    getProducts().then(function (res) {
      setItems(res.data);
    });
  }, []);

  function remove(id) {
    if (window.confirm("Supprimer ?")) {
      deleteProduct(id).then(function () {
        getProducts().then(function (res) {
          setItems(res.data);
        });
      });
    }
  }

  return (
    <div>
      <h2>Liste des produits</h2>

      {items.map(function (p) {
        return (
          <div key={p.id}>
            <Link to={"/product/" + p.id}>{p.title}</Link> — {p.price} $

            <Link to={"/edit/" + p.id} style={{ marginLeft: 10 }}>
              Modifier
            </Link>

            <button onClick={() => remove(p.id)} style={{ marginLeft: 10 }}>
              Supprimer
            </button>
          </div>
        );
      })}
    </div>
  );
}
