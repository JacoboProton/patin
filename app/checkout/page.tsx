// File: app/checkout/page.tsx
"use client";

import { useRouter } from "next/navigation";
import { useCart } from "@/lib/context/CartContext";
import { useState } from "react";

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleCheckout = async () => {
    if (items.length === 0) return;
    setLoading(true);
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items }),
      });
      const data = await response.json();
      if (data?.url) {
        // Redirect to Stripe Checkout
        window.location.href = data.url;
        // Optionally clear cart after redirect
        clearCart();
      } else {
        console.error("Checkout error", data);
        alert("Error creating checkout session.");
      }
    } catch (err) {
      console.error(err);
      alert("Unexpected error.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Carrito de Compra</h1>
      {items.length === 0 ? (
        <p className="text-gray-600">El carrito está vacío.</p>
      ) : (
        <div>
          <ul className="space-y-2 mb-4">
            {items.map((item) => (
              <li key={item.id} className="flex justify-between items-center border-b pb-2">
                <span>{item.name} x {item.quantity}</span>
                <span>{(item.price * item.quantity / 100).toLocaleString("es-ES", { style: "currency", currency: "USD" })}</span>
              </li>
            ))}
          </ul>
          <div className="flex justify-between font-semibold text-lg mb-6">
            <span>Total:</span>
            <span>{(totalPrice() / 100).toLocaleString("es-ES", { style: "currency", currency: "USD" })}</span>
          </div>
          <button
            onClick={handleCheckout}
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded disabled:opacity-50"
          >
            {loading ? "Procesando..." : "Pagar con Stripe"}
          </button>
        </div>
      )}
    </div>
  );
}
