import express from "express";

import {
  createCustomerInsurance,
  deleteCustomerInsurance,
  getCustomerInsuranceById,
  getCustomerInsurances,
  updateCustomerInsurance,
} from "../controllers/insurance.controller.js";

import { authenticate } from "../middleware/auth.middleware.js";
import { validate } from "../middleware/validate.middleware.js";

import {
  createInsuranceSchema,
  customerInsuranceParamsSchema,
  getCustomerInsurancesQuerySchema,
  updateInsuranceSchema,
} from "../validations/insurance.validation.js";

const router = express.Router({
  mergeParams: true,
});

router.use(authenticate);

router.post(
  "/",
  validate(customerInsuranceParamsSchema, "params"),
  validate(createInsuranceSchema),
  createCustomerInsurance,
);

router.get(
  "/",
  validate(customerInsuranceParamsSchema, "params"),
  validate(getCustomerInsurancesQuerySchema, "query"),
  getCustomerInsurances,
);

router.get(
  "/:insuranceId",
  validate(customerInsuranceParamsSchema, "params"),
  getCustomerInsuranceById,
);

router.put(
  "/:insuranceId",
  validate(customerInsuranceParamsSchema, "params"),
  validate(updateInsuranceSchema),
  updateCustomerInsurance,
);

router.delete(
  "/:insuranceId",
  validate(customerInsuranceParamsSchema, "params"),
  deleteCustomerInsurance,
);

export default router;
