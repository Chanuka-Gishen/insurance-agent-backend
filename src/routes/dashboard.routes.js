import express from "express";

import {
  getDashboardFollowUps,
  getDashboardRenewals,
  getDashboardSummary,
} from "../controllers/dashboard.controller.js";

import { authenticate } from "../middleware/auth.middleware.js";

import { validate } from "../middleware/validate.middleware.js";

import {
  dashboardFollowUpsQuerySchema,
  dashboardRenewalsQuerySchema,
} from "../validations/dashboard.validation.js";

const router = express.Router();

router.use(authenticate);

router.get("/summary", getDashboardSummary);

router.get(
  "/follow-ups",
  validate(dashboardFollowUpsQuerySchema, "query"),
  getDashboardFollowUps,
);

router.get(
  "/renewals",
  validate(dashboardRenewalsQuerySchema, "query"),
  getDashboardRenewals,
);

export default router;
