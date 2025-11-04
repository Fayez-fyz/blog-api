import express from "express";
import type { Response, Request } from "express";
import helmet from "helmet";
import morgan from "morgan";
import cors from "cors";
import cookieParser from "cookie-parser";
import logger from "./config/logger.js";
import authRoutes from "./routes/auth.route.js";
const app = express();

// Enable CORS for all origins
app.use(
  cors({
    origin: "*",
  })
);

// Use Helmet for setting security-related HTTP headers
app.use(helmet());

// Use Morgan for logging HTTP requests
app.use(morgan("dev"));

// Middleware to parse JSON bodies
app.use(express.json());

// Middleware to parse URL-encoded bodies
app.use(express.urlencoded({ extended: true }));

// Custom Morgan format to integrate with Winston logger
app.use(
  morgan("combined", {
    stream: {
      write: message => logger.info(message.trim()),
    },
  })
);

// Middleware to parse cookies
app.use(cookieParser());

app.get("/", (_req: Request, res: Response) => {
  res.send("Hello, World!");
});

app.get("/health", (_req: Request, res: Response) => {
  res.status(200).json({
    status: "OK",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

app.get("/api", (_req: Request, res: Response) => {
  res.status(200).json({ message: "API is working!" });
});

app.use("/api/auth", authRoutes);

export default app;
