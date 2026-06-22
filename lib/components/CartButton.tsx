import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/lib/context/CartContext";

export default function CartButton() {
  const { items } = useCart();
  const count = items.reduce((sum, i) => sum + i.quantity, 0);
  return (
    <Link href="/cart" className="flex items-center gap-2 bg-white text-black px-4 py-2 rounded-full font-bold hover:bg-emerald-400 transition-colors">
      <ShoppingCart size={18} /> Carrito ({count})
    </Link>
  );
}
