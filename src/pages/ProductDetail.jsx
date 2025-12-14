import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProduct } from "../api";

export default function ProductDetail() {
  const { id } = useParams();
  const [prod, setProd] = useState(null);

  useEffect(function () {
    getProduct(id).then(function (res) {
      setProd(res.data);
    });
  }, [id]);

  if (!prod) return <p>Chargement...</p>;

  return (
    <div>
      <h2>{prod.title}</h2>
      <p>{prod.price} $</p>
      <p>{prod.description}</p>
      <img src={prod.image} width="200" />
    </div>
  );
}
