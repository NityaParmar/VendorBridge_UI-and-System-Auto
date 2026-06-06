"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.clients = void 0;
const client_1 = require("./generated/prisma/client");
const adapter_pg_1 = require("@prisma/adapter-pg");
const pg_1 = __importDefault(require("pg"));
// 1. Set up the native database driver pool
const pool = new pg_1.default.Pool({ connectionString: process.env.DATABASE_URL });
// 2. Initialize the Prisma Driver Adapter
const adapter = new adapter_pg_1.PrismaPg(pool);
// 3. Pass the adapter directly into the new PrismaClient constructor
exports.clients = new client_1.PrismaClient({
    adapter: adapter,
    log: ['query', 'info', 'warn', 'error'], // Optional logging
});
