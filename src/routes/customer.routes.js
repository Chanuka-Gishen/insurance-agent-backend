import express from "express";

import {
  createCustomer,
  deleteCustomer,
  getCustomerById,
  getCustomers,
  updateCustomer,
} from "../controllers/customer.controller.js";

import { authenticate } from "../middleware/auth.middleware.js";
import { validate } from "../middleware/validate.middleware.js";

import {
  createCustomerSchema,
  customerIdSchema,
  getCustomersQuerySchema,
  updateCustomerSchema,
} from "../validations/customer.validation.js";

const router = express.Router();

router.use(authenticate);

router.post("/", validate(createCustomerSchema), createCustomer);

router.get("/", validate(getCustomersQuerySchema, "query"), getCustomers);

router.get("/:id", validate(customerIdSchema, "params"), getCustomerById);

router.patch(
  "/:id",
  validate(customerIdSchema, "params"),
  validate(updateCustomerSchema),
  updateCustomer,
);

router.delete("/:id", validate(customerIdSchema, "params"), deleteCustomer);

export default router;
