import type { Express, Request, Response } from "express";
import { createServer, type Server } from "node:http";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function registerRoutes(app: Express): Promise<Server> {
  // ─── STATUS ────────────────────────────────────────────────────────────────
  app.get("/api", (_req: Request, res: Response) => {
    res.json({ status: "API online" });
  });

  // ─── SENSORES ──────────────────────────────────────────────────────────────
  app.get("/api/sensores", async (_req: Request, res: Response) => {
    try {
      const data = await prisma.sensores.findMany({
        where: { deletado_em: null },
        include: { equipamentos: true },
        orderBy: { criado_em: "desc" },
      });
      res.json(data);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Erro ao buscar sensores" });
    }
  });

  app.get("/api/sensores/:id", async (req: Request, res: Response) => {
    try {
      const data = await prisma.sensores.findUnique({
        where: { id: Number(req.params.id) },
        include: { equipamentos: true, leituras_sensores: { take: 10, orderBy: { timestamp: "desc" } } },
      });
      if (!data) return res.status(404).json({ error: "Sensor não encontrado" });
      res.json(data);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Erro ao buscar sensor" });
    }
  });

  // ─── LEITURAS SENSORES ─────────────────────────────────────────────────────
  app.get("/api/leituras_sensores", async (req: Request, res: Response) => {
    try {
      const sensor_id = req.query.sensor_id ? Number(req.query.sensor_id) : undefined;
      const data = await prisma.leituras_sensores.findMany({
        where: sensor_id ? { sensor_id } : {},
        include: { sensores: true },
        orderBy: { timestamp: "desc" },
        take: 100,
      });
      res.json(data);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Erro ao buscar leituras" });
    }
  });

  // ─── EQUIPAMENTOS ──────────────────────────────────────────────────────────
  app.get("/api/equipamentos", async (_req: Request, res: Response) => {
    try {
      const data = await prisma.equipamentos.findMany({
        where: { deletado_em: null },
        include: { locais: true, sensores: true },
        orderBy: { criado_em: "desc" },
      });
      res.json(data);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Erro ao buscar equipamentos" });
    }
  });

  app.get("/api/equipamentos/:id", async (req: Request, res: Response) => {
    try {
      const data = await prisma.equipamentos.findUnique({
        where: { id: Number(req.params.id) },
        include: { locais: true, sensores: true },
      });
      if (!data) return res.status(404).json({ error: "Equipamento não encontrado" });
      res.json(data);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Erro ao buscar equipamento" });
    }
  });

  // ─── LOCAIS ────────────────────────────────────────────────────────────────
  app.get("/api/locais", async (_req: Request, res: Response) => {
    try {
      const data = await prisma.locais.findMany({
        where: { deletado_em: null },
        include: { empresas: true },
        orderBy: { criado_em: "desc" },
      });
      res.json(data);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Erro ao buscar locais" });
    }
  });

  // ─── EMPRESAS ──────────────────────────────────────────────────────────────
  app.get("/api/empresas", async (_req: Request, res: Response) => {
    try {
      const data = await prisma.empresas.findMany({
        where: { deletado_em: null },
        orderBy: { criado_em: "desc" },
      });
      res.json(data);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Erro ao buscar empresas" });
    }
  });

  // ─── ALARMES ───────────────────────────────────────────────────────────────
  app.get("/api/alarmes", async (_req: Request, res: Response) => {
    try {
      const data = await prisma.alarmes.findMany({
        include: { sensores: true },
        orderBy: { timestamp: "desc" },
        take: 50,
      });
      res.json(data);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Erro ao buscar alarmes" });
    }
  });

  // ─── DADOS HISTÓRICOS DIÁRIOS ──────────────────────────────────────────────
  app.get("/api/dados_historicos_diarios", async (req: Request, res: Response) => {
    try {
      const local_id = req.query.local_id ? Number(req.query.local_id) : undefined;
      const data = await prisma.dados_historicos_diarios.findMany({
        where: local_id ? { local_id } : {},
        include: { locais: true },
        orderBy: { data: "desc" },
        take: 30,
      });
      res.json(data);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Erro ao buscar histórico diário" });
    }
  });

  // ─── DADOS HISTÓRICOS HORÁRIOS ─────────────────────────────────────────────
  app.get("/api/dados_historicos_horarios", async (req: Request, res: Response) => {
    try {
      const local_id = req.query.local_id ? Number(req.query.local_id) : undefined;
      const data = await prisma.dados_historicos_horarios.findMany({
        where: local_id ? { local_id } : {},
        include: { locais: true },
        orderBy: { data_hora: "desc" },
        take: 48,
      });
      res.json(data);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Erro ao buscar histórico horário" });
    }
  });

  // ─── TARIFAS ENERGIA ───────────────────────────────────────────────────────
  app.get("/api/tarifas_energia", async (_req: Request, res: Response) => {
    try {
      const data = await prisma.tarifas_energia.findMany({
        where: { deletado_em: null, ativo: 1 },
        include: { empresas: true },
        orderBy: { data_vigencia: "desc" },
      });
      res.json(data);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Erro ao buscar tarifas" });
    }
  });

  // ─── LOGS SISTEMA ──────────────────────────────────────────────────────────
  app.get("/api/logs_sistema", async (_req: Request, res: Response) => {
    try {
      const data = await prisma.logs_sistema.findMany({
        orderBy: { timestamp: "desc" },
        take: 100,
      });
      res.json(data);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Erro ao buscar logs" });
    }
  });

  // ─── USUÁRIOS (sem senha) ──────────────────────────────────────────────────
  app.get("/api/usuarios", async (_req: Request, res: Response) => {
    try {
      const data = await prisma.usuarios.findMany({
        where: { deletado_em: null },
        select: {
          id: true,
          nome: true,
          email: true,
          tipo: true,
          telefone: true,
          ativo: true,
          criado_em: true,
        },
        orderBy: { criado_em: "desc" },
      });
      res.json(data);
    } catch (err) {
      console.error("ERRO USUARIOS COMPLETO:", JSON.stringify(err, null, 2));
      console.error("ERRO MENSAGEM:", (err as any)?.message);
      res.status(500).json({
        error: "Erro ao buscar usuários",
        detalhe: (err as any)?.message,
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}