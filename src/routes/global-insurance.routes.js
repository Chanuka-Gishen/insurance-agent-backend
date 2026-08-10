import express from "express";

import {
  getInsuranceById,
  getInsurances,
} from "../controllers/insurance.controller.js";

import { authenticate } from "../middleware/auth.middleware.js";
import { validate } from "../middleware/validate.middleware.js";

import {
  getInsurancesQuerySchema,
  insuranceIdSchema,
} from "../validations/insurance.validation.js";

const router = express.Router();

router.use(authenticate);

router.get("/", validate(getInsurancesQuerySchema, "query"), getInsurances);

router.get("/:id", validate(insuranceIdSchema, "params"), getInsuranceById);

export default router;
