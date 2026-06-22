// app/components/CartLink.tsx
"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/lib/context/CartContext";

export default function CartLink() {
  const { items } = useCart();
  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);
  return (
    <Link href="/cart" className="flex items-center gap-2 text-emerald-400 hover:text-emerald-300 relative">
      <ShoppingCart size={24} />
      {itemCount > 0 && (
        <span className="absolute -top-2 -right-2 bg-emerald-600 text-white rounded-full text-xs w-5 h-5 flex items-center justify-center">
          {itemCount}
        </span>
      )}
      <span className="hidden sm:inline">Carrito</span>
    </Link>
  );
}
