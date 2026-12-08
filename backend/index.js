import "dotenv/config";
import express from "express";
import { handleCMOAgentTask } from "./controllers/cmoAgentController.js";
import { handleCTOAgentTask } from "./controllers/ctoAgentController.js";
import { handleCFOAgentTask } from "./controllers/cfoAgentController.js";
import { handleCEOAgentTask } from "./controllers/ceoAgentController.js";
import vectorMemoryRoutes from "./routes/vectorMemoryRoutes.js";
import { handleOrchestratorRequest } from "./controllers/orchestratorAgentController.js";

const app = express();
app.use(express.json());
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", process.env.CORS_ORIGIN || "*");
  res.header("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,OPTIONS");
  res.header("Access-Control-Allow-Headers", "Content-Type,Authorization");
  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }
  next();
});

// ROUTES
app.post("/agent/cmo", handleCMOAgentTask);
app.post("/agent/cto", handleCTOAgentTask);
app.post("/agent/cfo", handleCFOAgentTask);
app.post("/agent/ceo", handleCEOAgentTask);
app.use("/vector-memory", vectorMemoryRoutes);
app.post("/agent/orchestrator", handleOrchestratorRequest);

app.get("/test", (req, res) => {
  res.json({ message: "Server is running" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Agent Server running on port ${PORT}`);
});
