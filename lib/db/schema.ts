import { pgTable, serial, text, timestamp, pgEnum, integer, json, varchar } from "drizzle-orm/pg-core";

// Define a basic "users" table for example purposes
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Enum para los niveles de experiencia
export const levelEnum = pgEnum("level", ["pro", "intermedio", "iniciacion"]);

// Tabla para Patines Completos o Tablas (Skates)
export const skates = pgTable("skates", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description"),
  level: levelEnum("level").notNull(),
  price: integer("price").notNull(), // Precio en centavos
  image_url: text("image_url"), // URL de la foto del producto
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Tabla para Ejes (Trucks)
export const trucks = pgTable("trucks", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description"),
  level: levelEnum("level").notNull(),
  price: integer("price").notNull(), // Precio en centavos
  image_url: text("image_url"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Tabla para Ruedas (Wheels)
export const wheels = pgTable("wheels", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description"),
  level: levelEnum("level").notNull(),
  price: integer("price").notNull(), // Precio en centavos
  image_url: text("image_url"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Tabla para Rodamientos (Bearings)
export const bearings = pgTable("bearings", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description"),
  level: levelEnum("level").notNull(),
  price: integer("price").notNull(), // Precio en centavos
  image_url: text("image_url"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Tabla para Lijas (Griptapes)
export const griptapes = pgTable("griptapes", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description"),
  level: levelEnum("level").notNull(),
  price: integer("price").notNull(), // Precio en centavos
  image_url: text("image_url"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Tabla para Tornillería (Hardware)
export const hardware = pgTable("hardware", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description"),
  level: levelEnum("level").notNull(),
  price: integer("price").notNull(), // Precio en centavos
  image_url: text("image_url"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Tabla para Gomas (Bushings)
export const bushings = pgTable("bushings", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description"),
  level: levelEnum("level").notNull(),
  price: integer("price").notNull(), // Precio en centavos
  image_url: text("image_url"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Tabla para Elevadores (Riser Pads)
export const riser_pads = pgTable("riser_pads", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description"),
  level: levelEnum("level").notNull(),
  price: integer("price").notNull(), // Precio en centavos
  image_url: text("image_url"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Tabla para Herramientas (Tools)
export const tools = pgTable("tools", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description"),
  level: levelEnum("level").notNull(),
  price: integer("price").notNull(), // Precio en centavos
  image_url: text("image_url"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// --- NUEVAS CATEGORÍAS (Accesorios y Ropa) ---

export const helmets = pgTable("helmets", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description"),
  level: levelEnum("level").notNull(),
  price: integer("price").notNull(),
  image_url: text("image_url"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const tool_bags = pgTable("tool_bags", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description"),
  level: levelEnum("level").notNull(),
  price: integer("price").notNull(),
  image_url: text("image_url"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const knee_pads = pgTable("knee_pads", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description"),
  level: levelEnum("level").notNull(),
  price: integer("price").notNull(),
  image_url: text("image_url"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const elbow_pads = pgTable("elbow_pads", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description"),
  level: levelEnum("level").notNull(),
  price: integer("price").notNull(),
  image_url: text("image_url"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const caps = pgTable("caps", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description"),
  level: levelEnum("level").notNull(),
  price: integer("price").notNull(),
  image_url: text("image_url"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const t_shirts = pgTable("t_shirts", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description"),
  level: levelEnum("level").notNull(),
  price: integer("price").notNull(),
  image_url: text("image_url"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const pants = pgTable("pants", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description"),
  level: levelEnum("level").notNull(),
  price: integer("price").notNull(),
  image_url: text("image_url"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const skate_shoes = pgTable("skate_shoes", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description"),
  level: levelEnum("level").notNull(),
  price: integer("price").notNull(),
  image_url: text("image_url"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const backpacks = pgTable("backpacks", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description"),
  level: levelEnum("level").notNull(),
  price: integer("price").notNull(),
  image_url: text("image_url"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const socks = pgTable("socks", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description"),
  level: levelEnum("level").notNull(),
  price: integer("price").notNull(),
  image_url: text("image_url"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const belts = pgTable("belts", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description"),
  level: levelEnum("level").notNull(),
  price: integer("price").notNull(),
  image_url: text("image_url"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const sunglasses = pgTable("sunglasses", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description"),
  level: levelEnum("level").notNull(),
  price: integer("price").notNull(),
  image_url: text("image_url"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const stickers = pgTable("stickers", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description"),
  level: levelEnum("level").notNull(),
  price: integer("price").notNull(),
  image_url: text("image_url"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const patches = pgTable("patches", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description"),
  level: levelEnum("level").notNull(),
  price: integer("price").notNull(),
  image_url: text("image_url"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Tabla para Orders (Pedidos)
export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  items: json("items").notNull(), // array de objetos {id, name, price, quantity}
  total: integer("total").notNull(), // precio total en centavos
  status: varchar("status", { length: 20 }).default("pending").notNull(), // pending, paid, canceled
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
