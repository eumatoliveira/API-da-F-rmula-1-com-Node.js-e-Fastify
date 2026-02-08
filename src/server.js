import Fastify from "fastify";
import cors from "@fastify/cors";
import { teams, drivers } from "./data.js";

const server = Fastify({
  logger: true,
});

// Register CORS
await server.register(cors, {
  origin: "*", // In production, replace with specific domain
});

/**
 * Health Check
 */
server.get("/", async (request, reply) => {
  return { status: "success", message: "F1 Minimal API is running 🏎️" };
});

/**
 * Get all teams
 */
server.get("/teams", async (request, reply) => {
  return teams;
});

/**
 * Get all drivers
 */
server.get("/drivers", async (request, reply) => {
  return drivers;
});

/**
 * Filter Driver by Team
 * Query parameter: ?team=McLaren
 */
server.get("/drivers/filter", async (request, reply) => {
  const { team } = request.query;
  
  if (!team) {
    return drivers;
  }

  const filteredDrivers = drivers.filter(
    (d) => d.team.toLowerCase() === team.toLowerCase()
  );

  return filteredDrivers;
});

/**
 * Get driver by ID
 */
server.get("/drivers/:id", async (request, reply) => {
  const id = parseInt(request.params.id);
  const driver = drivers.find((d) => d.id === id);

  if (!driver) {
    return reply.status(404).send({ error: "Driver not found" });
  }

  return driver;
});

/**
 * Run the server
 */
const start = async () => {
  try {
    await server.listen({ port: 3333, host: "0.0.0.0" });
    console.log("Server listening on http://localhost:3333");
  } catch (err) {
    server.log.error(err);
    process.exit(1);
  }
};

start();
