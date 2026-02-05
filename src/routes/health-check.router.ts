import express from "express";

const healthCheckRouter = express.Router();

// Readiness Check: Ensure server is ready to accept traffic
// Meaning: The server is up and running, but it may not be able to handle requests
healthCheckRouter.get("/health", (req, res) => {
  res.status(200).send("OK");
});

// Startup Check: Verify server initialization
// Meaning: The server is up and running, and it is able to handle requests
// healthCheckRouter.get("/readiness", readiness);
healthCheckRouter.get("/test", (req, res) => {
  res.send("Test Endpoint is working!");
});

export default healthCheckRouter;
