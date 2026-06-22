
import Link from "next/link";
import React from "react";
import { db } from "@/lib/db";
import * as schema from "@/lib/db/schema";
import { desc } from "drizzle-orm";
export const dynamic = "force-dynamic";
import { Star, HardHat, Shield, Wrench, Zap, ShoppingCart, Backpack, Glasses, Sticker, Footprints, Shirt } from "lucide-react";
import CartLink from "@/app/components/CartLink";

export default async function Home() {
  // Realizamos todas las consultas en paralelo para máxima velocidad
  const [
    skates, trucks, wheels, bearings, griptapes, hardware, bushings, riser_pads,
    tools, helmets, tool_bags, knee_pads, elbow_pads, caps, t_shirts, pants,
    skate_shoes, backpacks, socks, belts, sunglasses, stickers, patches
  ] = await Promise.all([
    db.select().from(schema.skates).orderBy(desc(schema.skates.createdAt)),
    db.select().from(schema.trucks).orderBy(desc(schema.trucks.createdAt)),
    db.select().from(schema.wheels).orderBy(desc(schema.wheels.createdAt)),
    db.select().from(schema.bearings).orderBy(desc(schema.bearings.createdAt)),
    db.select().from(schema.griptapes).orderBy(desc(schema.griptapes.createdAt)),
    db.select().from(schema.hardware).orderBy(desc(schema.hardware.createdAt)),
    db.select().from(schema.bushings).orderBy(desc(schema.bushings.createdAt)),
    db.select().from(schema.riser_pads).orderBy(desc(schema.riser_pads.createdAt)),
    db.select().from(schema.tools).orderBy(desc(schema.tools.createdAt)),
    db.select().from(schema.helmets).orderBy(desc(schema.helmets.createdAt)),
    db.select().from(schema.tool_bags).orderBy(desc(schema.tool_bags.createdAt)),
    db.select().from(schema.knee_pads).orderBy(desc(schema.knee_pads.createdAt)),
    db.select().from(schema.elbow_pads).orderBy(desc(schema.elbow_pads.createdAt)),
    db.select().from(schema.caps).orderBy(desc(schema.caps.createdAt)),
    db.select().from(schema.t_shirts).orderBy(desc(schema.t_shirts.createdAt)),
    db.select().from(schema.pants).orderBy(desc(schema.pants.createdAt)),
    db.select().from(schema.skate_shoes).orderBy(desc(schema.skate_shoes.createdAt)),
    db.select().from(schema.backpacks).orderBy(desc(schema.backpacks.createdAt)),
    db.select().from(schema.socks).orderBy(desc(schema.socks.createdAt)),
    db.select().from(schema.belts).orderBy(desc(schema.belts.createdAt)),
    db.select().from(schema.sunglasses).orderBy(desc(schema.sunglasses.createdAt)),
    db.select().from(schema.stickers).orderBy(desc(schema.stickers.createdAt)),
    db.select().from(schema.patches).orderBy(desc(schema.patches.createdAt)),
  ]);

  return (
    <main className="min-h-screen bg-neutral-950 text-white font-sans selection:bg-neon-green selection:text-black">
      {/* Navbar Minimalista */}
      <nav className="fixed w-full z-50 top-0 bg-neutral-950/80 backdrop-blur-md border-b border-white/10 px-6 py-4 flex justify-between items-center">
        <div className="text-2xl font-black tracking-tighter uppercase italic">
          JACSKATE<span className="text-emerald-500">-SHOP</span>
        </div>
        <CartLink />
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 lg:px-20 overflow-hidden flex flex-col items-center text-center">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/20 rounded-full blur-[120px] pointer-events-none" />
        
        <span className="px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-sm font-semibold mb-6 flex items-center gap-2 backdrop-blur-md">
          <Zap size={16} className="text-emerald-400" />
          Catálogo Completo 2026
        </span>
        <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-none mb-6">
          Todo para <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
            Tu Skate
          </span>
        </h1>
        <p className="text-neutral-400 text-lg md:text-xl max-w-2xl mx-auto mb-10">
          Desde el hardware más duro hasta la ropa con más estilo. Explora todas nuestras categorías agrupadas para ti.
        </p>
      </section>

      {/* Catálogo Agrupado */}
      <section className="px-6 lg:px-20 py-20 bg-neutral-900/50">
        <div className="max-w-7xl mx-auto space-y-32">
          <section className="space-y-12">
            <GroupHeader title="Skates y Piezas Core" icon={<Star className="text-emerald-400" size={32} />} />
            <CategorySection title="Skates Completos" items={skates} icon={<Star size={20} />} />
            <CategorySection title="Ejes (Trucks)" items={trucks} icon={<Shield size={20} />} />
            <CategorySection title="Ruedas (Wheels)" items={wheels} icon={<Zap size={20} />} />
            <CategorySection title="Rodamientos" items={bearings} icon={<Star size={20} />} />
            <CategorySection title="Lijas" items={griptapes} icon={<Star size={20} />} />
            <CategorySection title="Tornillería" items={hardware} icon={<Wrench size={20} />} />
            <CategorySection title="Gomas (Bushings)" items={bushings} icon={<Shield size={20} />} />
            <CategorySection title="Elevadores" items={riser_pads} icon={<Shield size={20} />} />
          </section>
          <section className="space-y-12">
            <GroupHeader title="Protecciones" icon={<HardHat className="text-emerald-400" size={32} />} />
            <CategorySection title="Cascos" items={helmets} icon={<HardHat size={20} />} />
            <CategorySection title="Rodilleras" items={knee_pads} icon={<Shield size={20} />} />
            <CategorySection title="Coderas" items={elbow_pads} icon={<Shield size={20} />} />
          </section>
          <section className="space-y-12">
            <GroupHeader title="Ropa y Calzado" icon={<Shirt className="text-emerald-400" size={32} />} />
            <CategorySection title="Zapatillas" items={skate_shoes} icon={<Footprints size={20} />} />
            <CategorySection title="Camisetas" items={t_shirts} icon={<Shirt size={20} />} />
            <CategorySection title="Pantalones" items={pants} icon={<Shirt size={20} />} />
            <CategorySection title="Gorras" items={caps} icon={<Shirt size={20} />} />
            <CategorySection title="Calcetines" items={socks} icon={<Shirt size={20} />} />
            <CategorySection title="Cinturones" items={belts} icon={<Shirt size={20} />} />
          </section>
          <section className="space-y-12">
            <GroupHeader title="Accesorios y Extras" icon={<Backpack className="text-emerald-400" size={32} />} />
            <CategorySection title="Mochilas" items={backpacks} icon={<Backpack size={20} />} />
            <CategorySection title="Bolsas de Herramientas" items={tool_bags} icon={<Wrench size={20} />} />
            <CategorySection title="Herramientas" items={tools} icon={<Wrench size={20} />} />
            <CategorySection title="Gafas" items={sunglasses} icon={<Glasses size={20} />} />
            <CategorySection title="Pegatinas" items={stickers} icon={<Sticker size={20} />} />
            <CategorySection title="Parches" items={patches} icon={<Sticker size={20} />} />
          </section>
        </div>
      </section>

      {/* Footer Minimalista */}
      <footer className="border-t border-white/10 px-6 py-10 text-center text-neutral-500 text-sm">
        <p>&copy; {new Date().getFullYear()} JACSKATE-SHOP. Construido con Next.js y NeonTech.</p>
      </footer>
    </main>
  );
}

function GroupHeader({ title, icon }: { title: string, icon: React.ReactNode }) {
  return (
    <div className="flex items-center gap-4 border-b border-white/10 pb-6">
      {icon}
      <h2 className="text-5xl font-black uppercase italic tracking-tighter text-white">{title}</h2>
    </div>
  );
}

function CategorySection({ title, items, icon }: { title: string; items: any[]; icon: React.ReactNode }) {
  return (
    <div className="pl-0 md:pl-12">
      <h3 className="text-2xl font-black uppercase italic mb-6 text-neutral-300">{title}</h3>
      {items.length === 0 ? (
        <div className="bg-neutral-900/30 border border-white/5 rounded-2xl p-8 text-center text-neutral-500 italic">
          Próximamente nuevos productos en esta categoría.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
          {items.map((item) => (
            <ProductCard key={item.id} item={item} icon={icon} />
          ))}
        </div>
      )}
    </div>
  );
}



// Subcomponente para las Tarjetas de Producto
function ProductCard({ item, icon }: { item: any; icon: React.ReactNode }) {
  const formatPrice = (cents: number) => {
    return new Intl.NumberFormat("es-ES", {
      style: "currency",
      currency: "EUR",
    }).format(cents / 100);
  };

  return (
    <Link href={`/product/${item.id}`}>
      <div className="group relative bg-neutral-900 border border-white/5 rounded-2xl p-6 hover:border-emerald-500/50 hover:bg-neutral-800 transition-all cursor-pointer flex flex-col">
        {/* Badge de Nivel */}
        <div className="absolute top-4 right-4 bg-white/5 backdrop-blur-sm border border-white/10 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-neutral-300 flex items-center gap-1.5 z-10">
          {icon}
          {item.level}
        </div>

        <div className="w-full h-40 bg-neutral-950/50 rounded-xl mb-4 flex items-center justify-center group-hover:scale-[1.02] transition-transform overflow-hidden relative">
          {item.image_url ? (
            <img src={item.image_url} alt={item.name} className="object-cover w-full h-full" />
          ) : (
            <span className="text-neutral-800 font-black text-4xl italic opacity-50">SK8</span>
          )}
        </div>

        <div className="flex-1 flex flex-col">
          <h4 className="text-xl font-black uppercase leading-tight mb-2 group-hover:text-emerald-400 transition-colors">
            {item.name}
          </h4>
          <p className="text-neutral-400 text-xs mb-6 line-clamp-2 flex-1">
            {item.description}
          </p>
          
          <div className="flex items-center justify-between mt-auto">
            <span className="text-2xl font-black text-white">
              {formatPrice(item.price)}
            </span>
            <button className="bg-white/10 hover:bg-white text-white hover:text-black p-2.5 rounded-xl transition-colors">
              <ShoppingCart size={18} />
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}