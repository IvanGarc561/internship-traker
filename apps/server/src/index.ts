// apps/server/src/index.ts
import express from "express";
import cors from "cors";
import { PrismaClient } from "@prisma/client";

const app = express();
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());

// Health check
app.get("/", (_req, res) => {
  res.json({ status: "ok" });
});

// Example: list all applications
app.get("/applications", async (_req, res) => {
  const apps = await prisma.application.findMany({
    include: { company: true },
  });
  res.json(apps);
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`API running at http://localhost:${PORT}`);
});
