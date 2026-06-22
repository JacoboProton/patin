import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import * as schema from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/lib/context/CartContext";
import AddToCartButton from "@/app/components/AddToCartButton";
export default async function ProductDetail({ params }: { params: { id: string } }) {
  const { id: rawId } = await params;
  const id = parseInt(rawId, 10);
  if (isNaN(id)) {
    notFound();
    return;
  }

  // Attempt to locate the product across all tables.
  const tables = [
    schema.skates,
    schema.trucks,
    schema.wheels,
    schema.bearings,
    schema.griptapes,
    schema.hardware,
    schema.bushings,
    schema.riser_pads,
    schema.tools,
    schema.helmets,
    schema.tool_bags,
    schema.knee_pads,
    schema.elbow_pads,
    schema.caps,
    schema.t_shirts,
    schema.pants,
    schema.skate_shoes,
    schema.backpacks,
    schema.socks,
    schema.belts,
    schema.sunglasses,
    schema.stickers,
    schema.patches,
  ];
  let item: any = null;
  for (const table of tables) {
    const res = await db.select().from(table as any).where(eq((table as any).id, id)).limit(1);
    if (res.length) {
      item = res[0];
      break;
    }
  }
  if (!item) {
    notFound();
  }
  const formatPrice = (cents: number) =>
    new Intl.NumberFormat("es-ES", {
      style: "currency",
      currency: "EUR",
    }).format(cents / 100);

  return (
    <main className="min-h-screen bg-neutral-950 text-white p-6">
      <Link href="/" className="text-emerald-400 hover:underline mb-4 inline-block">
        ← Volver al inicio
      </Link>
      <section className="max-w-4xl mx-auto bg-neutral-900 rounded-2xl p-8 border border-white/10">
        <div className="flex flex-col md:flex-row gap-8">
          <div className="flex-1 h-64 md:h-auto bg-neutral-800 rounded-xl overflow-hidden flex items-center justify-center">
            {item.image_url ? (
              <img src={item.image_url} alt={item.name} className="object-cover w-full h-full" />
            ) : (
              <span className="text-4xl font-black text-neutral-500">SK8</span>
            )}
          </div>
          <div className="flex-1 flex flex-col">
            <h1 className="text-3xl font-black uppercase mb-4">{item.name}</h1>
            <p className="text-neutral-300 mb-4 line-clamp-4">{item.description}</p>
            <div className="mt-auto flex items-center justify-between">
              <span className="text-2xl font-black text-emerald-400">{formatPrice(item.price)}</span>
              <AddToCartButton item={item} />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
