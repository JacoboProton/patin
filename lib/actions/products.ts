"use server";

import { db } from "@/lib/db";
import { skates, trucks, wheels, bearings } from "@/lib/db/schema";
import { desc } from "drizzle-orm";

export async function getAllSkates() {
  return await db.select().from(skates).orderBy(desc(skates.createdAt));
}

export async function getAllTrucks() {
  return await db.select().from(trucks).orderBy(desc(trucks.createdAt));
}

export async function getAllWheels() {
  return await db.select().from(wheels).orderBy(desc(wheels.createdAt));
}

export async function getAllBearings() {
  return await db.select().from(bearings).orderBy(desc(bearings.createdAt));
}
