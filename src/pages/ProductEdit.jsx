import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getProduct, updateProduct } from "../api";

export default function ProductEdit() {
  const { id } = useParams();
  const nav = useNavigate();
  const [prod, setProd] = useState({});

  useEffect(function () {
    getProduct(id).then(function (res) {
      setProd(res.data);
    });
  }, [id]);

  function save(e) {
    e.preventDefault();
    updateProduct(id, prod).then(function () {
      nav("/");
    });
  }

  return (
    <form onSubmit={save}>
      <h2>Modifier</h2>

      <input
        value={prod.title || ""}
        onChange={(e) => setProd({ ...prod, title: e.target.value })}
      />

      <input
        value={prod.price || ""}
        onChange={(e) => setProd({ ...prod, price: e.target.value })}
      />

      <button>Enregistrer</button>
    </form>
  );
}
