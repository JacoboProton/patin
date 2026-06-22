// app/components/AddToCartButton.tsx
"use client";

import { useCart } from "@/lib/context/CartContext";
import { ShoppingCart } from "lucide-react";

export default function AddToCartButton({ item }: { item: any }) {
  const { addItem } = useCart();
  const handleAdd = () => {
    addItem({
      id: item.id,
      name: item.name,
      price: item.price,
      image_url: item.image_url,
    });
  };
  return (
    <button
      onClick={handleAdd}
      className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-xl flex items-center gap-2"
    >
      <ShoppingCart size={18} /> Añadir al carrito
    </button>
  );
}
