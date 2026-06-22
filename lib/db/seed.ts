// lib/db/seed.ts
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";
import * as dotenv from "dotenv";
import { fetchProductImage } from "@/lib/utils/googleImage";

// Load environment variables from .env.local
dotenv.config({ path: ".env.local" });

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is not set in the environment variables.");
}

const sql = neon(process.env.DATABASE_URL);
const db = drizzle(sql, { schema });

async function seed() {
  console.log("🌱 Iniciando el seedeo de la base de datos con imágenes...");

  try {
    // Helper to enrich product data with image URLs
    const enrich = async (items: any[]) => {
      return await Promise.all(
        items.map(async (p) => ({
          ...p,
          image_url: await fetchProductImage(p.name),
        }))
      );
    };

    // 1. Skates (Patines Completos)
    const skatesData = [
      { name: "Titus Schranz Pro Complete", description: "El mejor patín completo para profesionales.", level: "pro", price: 12000 },
      { name: "Element Section Complete", description: "Tabla perfecta para patinadores intermedios.", level: "intermedio", price: 9000 },
      { name: "Powell Golden Dragon", description: "Excelente para empezar a patinar.", level: "iniciacion", price: 6500 },
    ];
    const skates = await enrich(skatesData);
    await db.insert(schema.skates).values(skates);
    console.log("✅ Skates insertados.");

    // 2. Trucks (Ejes)
    const trucksData = [
      { name: "Independent Stage 11 Hollow", description: "Ejes súper ligeros para pros.", level: "pro", price: 7500 },
      { name: "Thunder Hi 147", description: "Ejes duraderos y fiables.", level: "intermedio", price: 5500 },
      { name: "Tensor Alloys", description: "Ejes económicos para iniciarse.", level: "iniciacion", price: 3500 },
    ];
    const trucks = await enrich(trucksData);
    await db.insert(schema.trucks).values(trucks);
    console.log("✅ Ejes insertados.");

    // 3. Wheels (Ruedas)
    const wheelsData = [
      { name: "Spitfire Formula Four 99a", description: "No se cuadran. Lo mejor del mercado.", level: "pro", price: 5000 },
      { name: "Bones 100s OG", description: "Ruedas de alta calidad a buen precio.", level: "intermedio", price: 3500 },
      { name: "Mini Logo A-Cut", description: "Perfectas para rodar tus primeros kilómetros.", level: "iniciacion", price: 2000 },
    ];
    const wheels = await enrich(wheelsData);
    await db.insert(schema.wheels).values(wheels);
    console.log("✅ Ruedas insertadas.");

    // 4. Bearings (Rodamientos)
    const bearingsData = [
      { name: "Bones Swiss Ceramics", description: "Rodamientos de altísima precisión.", level: "pro", price: 15000 },
      { name: "Bones Reds", description: "El estándar de la industria.", level: "intermedio", price: 2500 },
      { name: "Mini Logo Bearings", description: "Baratos y fiables.", level: "iniciacion", price: 1500 },
    ];
    const bearings = await enrich(bearingsData);
    await db.insert(schema.bearings).values(bearings);
    console.log("✅ Rodamientos insertados.");

    // Additional categories can be added in the same pattern (griptapes, hardware, etc.)
    // For brevity, only the core tables are seeded here.

    console.log("🎉 Seedeo completado con éxito!");
  } catch (error) {
    console.error("❌ Error durante el seedeo:", error);
  }
}

seed();



