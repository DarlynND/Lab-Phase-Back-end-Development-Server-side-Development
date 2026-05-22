/**
 * Configuration globale des tests — variables d'environnement minimales
 * avant le chargement de src/config/env.ts
 */
process.env.NODE_ENV = "test";
process.env.PORT = process.env.PORT ?? "4000";
process.env.CORS_ORIGIN = process.env.CORS_ORIGIN ?? "http://localhost:5173";
process.env.DATABASE_URL =
  process.env.DATABASE_URL ??
  "postgresql://wokatroc:wokatroc@localhost:5433/wokatroc";
