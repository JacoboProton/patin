// app/cart/page.tsx
"use client";

import Link from "next/link";
import { useCart } from "@/lib/context/CartContext";
import { FaTrashAlt } from "react-icons/fa";

export default function CartPage() {
  const { items, removeItem, clearCart, totalPrice } = useCart();

  const formatPrice = (cents: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(cents / 100);

  return (
    <main className="min-h-screen bg-neutral-950 text-white p-6">
      <Link href="/" className="text-emerald-400 hover:underline mb-4 inline-block">
        ← Volver al inicio
      </Link>
      <section className="max-w-4xl mx-auto bg-neutral-900 rounded-2xl p-8 border border-white/10">
        <h1 className="text-3xl font-bold mb-6">Carrito de Compras</h1>
        {items.length === 0 ? (
          <p className="text-center text-gray-400">El carrito está vacío.</p>
        ) : (
          <>
            <ul className="space-y-4">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between bg-neutral-800 p-4 rounded-lg"
                >
                  <div className="flex items-center space-x-4">
                    {item.image_url && (
                      <img
                        src={item.image_url}
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded"
                      />
                    )}
                    <div>
                      <h2 className="font-medium text-lg">{item.name}</h2>
                      <p className="text-sm text-gray-400">Qty: {item.quantity}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className="font-medium">{formatPrice(item.price * item.quantity)}</span>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-red-500 hover:text-red-300"
                      aria-label={`Remove ${item.name}`}
                    >
                      <FaTrashAlt />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex justify-between items-center border-t border-white/10 pt-4">
              <span className="text-xl font-semibold">Total:</span>
              <span className="text-2xl font-bold text-emerald-400">
                {formatPrice(totalPrice())}
              </span>
            </div>
            <div className="mt-8 flex justify-end space-x-4">
              <button
                onClick={clearCart}
                className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded"
              >
                Vaciar carrito
              </button>
              <button
                className="px-6 py-2 bg-emerald-600 hover:bg-emerald-500 rounded text-white"
                // Placeholder for real checkout integration
                onClick={() => alert("Proceso de pago no implementado.")}
              >
                Proceder al pago
              </button>
            </div>
          </>
        )}
      </section>
    </main>
  );
}
