'use client';

import { useState, useEffect } from "react";
import { getProducts } from "@/lib/magento";

export default function ProductList() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getProducts()
      .then((data) => {
        setProducts(data.items);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="p-4">Carregando produtos do Magento...</div>;
  if (error) return <div className="p-4 text-red-500">Erro: {error}</div>;

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Produtos — Magento PoC</h1>
      <p className="text-sm text-gray-600 mb-4">Total: {products.length}</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {products.map((p) => (
          <div key={p.sku} className="border p-4 rounded">
            <h3 className="font-semibold">{p.name}</h3>
            <p className="text-sm text-gray-500">SKU: {p.sku}</p>
            <p className="text-sm font-medium">
              R$ {p.price?.regularAmount?.value?.toFixed(2) ?? "—"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}


