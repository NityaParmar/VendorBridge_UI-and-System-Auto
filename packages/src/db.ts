import { PrismaClient } from "./generated/prisma/client"; 
import { PrismaPg } from "@prisma/adapter-pg";

import pg from "pg";

// 1. Set up the native database driver pool
const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });

// 2. Initialize the Prisma Driver Adapter
const adapter = new PrismaPg(pool);

// 3. Pass the adapter directly into the new PrismaClient constructor
export const clients = new PrismaClient({
  adapter: adapter,
  log: ['query', 'info', 'warn', 'error'], // Optional logging
}); 
