import express from "express";
import cors from "cors";

import authRoutes from "./routes/auth.routes.js";
import customerRoutes from "./routes/customer.routes.js";
import insuranceRoutes from "./routes/insurance.routes.js";
import globalInsuranceRoutes from "./routes/global-insurance.routes.js";
import dashboardRoutes from "./routes/dashboard.routes.js";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Insurance Tracker API is running",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/customers", customerRoutes);
app.use("/api/customers/:customerId/insurances", insuranceRoutes);
app.use("/api/insurances", globalInsuranceRoutes);
app.use("/api/dashboard", dashboardRoutes);

export default app;
