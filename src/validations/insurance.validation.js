import Joi from "joi";

import {
  CUSTOMER_COMPANIES,
  CUSTOMER_INSURANCE_TYPES,
  INSURANCE_STATUS,
} from "../constants/customer.constants.js";

export const createInsuranceSchema = Joi.object({
  policyNumber: Joi.string().trim().max(100).allow("", null),

  insuranceType: Joi.string()
    .valid(...CUSTOMER_INSURANCE_TYPES)
    .required()
    .messages({
      "any.required": "Insurance type is required",
      "any.only": "Invalid insurance type",
    }),

  insuranceCompany: Joi.string()
    .valid(...CUSTOMER_COMPANIES)
    .allow("", null),

  description: Joi.string().trim().max(1000).allow("", null),

  premiumAmount: Joi.number().min(0).allow(null),

  insuredValue: Joi.number().min(0).allow(null),

  startDate: Joi.date().allow(null),

  expiryDate: Joi.date().allow(null),

  status: Joi.string().valid(...INSURANCE_STATUS),

  notes: Joi.string().trim().max(3000).allow("", null),
});

export const updateInsuranceSchema = Joi.object({
  policyNumber: Joi.string().trim().max(100).allow("", null),

  insuranceType: Joi.string().valid(...CUSTOMER_INSURANCE_TYPES),

  insuranceCompany: Joi.string()
    .valid(...CUSTOMER_COMPANIES)
    .allow("", null),

  description: Joi.string().trim().max(1000).allow("", null),

  premiumAmount: Joi.number().min(0).allow(null),

  insuredValue: Joi.number().min(0).allow(null),

  startDate: Joi.date().allow(null),

  expiryDate: Joi.date().allow(null),

  status: Joi.string().valid(...INSURANCE_STATUS),

  notes: Joi.string().trim().max(3000).allow("", null),
})
  .min(1)
  .messages({
    "object.min": "At least one field is required to update insurance",
  });

export const customerInsuranceParamsSchema = Joi.object({
  customerId: Joi.string().hex().length(24).required().messages({
    "string.hex": "Invalid customer ID",
    "string.length": "Invalid customer ID",
    "any.required": "Customer ID is required",
  }),

  insuranceId: Joi.string().hex().length(24).optional().messages({
    "string.hex": "Invalid insurance ID",
    "string.length": "Invalid insurance ID",
  }),
});

export const getCustomerInsurancesQuerySchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),

  limit: Joi.number().integer().min(1).max(100).default(20),

  insuranceType: Joi.string()
    .valid(...CUSTOMER_INSURANCE_TYPES)
    .allow("", null),

  insuranceCompany: Joi.string()
    .valid(...CUSTOMER_COMPANIES)
    .allow("", null),

  status: Joi.string()
    .valid(...INSURANCE_STATUS)
    .allow("", null),

  search: Joi.string().trim().allow("", null),
});

export const insuranceIdSchema = Joi.object({
  id: Joi.string().hex().length(24).required().messages({
    "string.hex": "Invalid insurance ID",
    "string.length": "Invalid insurance ID",
    "any.required": "Insurance ID is required",
  }),
});

export const getInsurancesQuerySchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),

  limit: Joi.number().integer().min(1).max(100).default(20),

  search: Joi.string().trim().allow("", null),

  customerId: Joi.string().hex().length(24).allow("", null),

  insuranceType: Joi.string()
    .valid(...CUSTOMER_INSURANCE_TYPES)
    .allow("", null),

  insuranceCompany: Joi.string()
    .valid(...CUSTOMER_COMPANIES)
    .allow("", null),

  status: Joi.string()
    .valid(...INSURANCE_STATUS)
    .allow("", null),

  expiryFrom: Joi.date().allow(null),

  expiryTo: Joi.date().allow(null),

  startFrom: Joi.date().allow(null),

  startTo: Joi.date().allow(null),

  sortBy: Joi.string()
    .valid(
      "createdAt",
      "expiryDate",
      "startDate",
      "premiumAmount",
      "insuredValue",
    )
    .default("createdAt"),

  sortOrder: Joi.string().valid("asc", "desc").default("desc"),
});
