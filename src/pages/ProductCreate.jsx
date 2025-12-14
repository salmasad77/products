import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createProduct } from "../api";

export default function ProductCreate() {
  const nav = useNavigate();
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");

  function save(e) {
    e.preventDefault();

    createProduct({ title: title, price: price }).then(function () {
      nav("/");
    });
  }

  return (
    <form onSubmit={save}>
      <h2>Ajouter</h2>

      <input placeholder="Titre" onChange={(e) => setTitle(e.target.value)} />
      <br />

      <input placeholder="Prix" onChange={(e) => setPrice(e.target.value)} />
      <br />

      <button>Créer</button>
    </form>
  );
}
