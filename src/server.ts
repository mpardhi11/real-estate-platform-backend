import cors from "cors";
import express, { Request, Response } from "express";

const PORT = Number(process.env.PORT) || 8088;
const app = express();

// Apply Morgan middleware
// app.use(morganStream);
// Disable the default 'X-Powered-By' header
app.disable("x-powered-by");
// Enable CORS with options
// app.use(cors(corsOptions));
// Middleware to parse incoming requests
app.use(express.json());
// Middleware to parse incoming requests with urlencoded payloads
app.use(express.urlencoded({ extended: true }));
// Middleware to serve static files from the 'public' folder
app.use(express.static("public"));

// Mount the routes
// app.use("/api/v1", v1Router);
// Mount the health check routes
// app.use(healthCheckRouter);
// Mount the metrics route
// app.use(metricsRouter);
// Error handling middleware
// app.use(errorHandler);
// Not found handler middleware for handling non-existing routes
app.get("/test", (req: Request, res: Response) => {
  res.send("Server is running fine");
});

app.listen(3000, "localhost", () => {
  console.info(`[ ready ] http://localhost:3000`);
});
