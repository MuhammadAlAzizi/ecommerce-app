
import React from "react";
import { useParams } from "react-router-dom";

const dummy = [
  { id: "1", name: "Produk A", price: 10000, desc: "Deskripsi A" },
  { id: "2", name: "Produk B", price: 20000, desc: "Deskripsi B" },
];

const ProductDetail = () => {
  const { id } = useParams();
  const item = dummy.find((p) => p.id === id);

  if (!item) return <p>Produk tidak ditemukan</p>;

  return (
    <div>
      <h2>{item.name}</h2>
      <p>{item.desc}</p>
      <p>Rp {item.price}</p>
    </div>
  );
};

export default ProductDetail;
