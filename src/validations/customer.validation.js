import Joi from "joi";
import {
  CUSTOMER_SOURCE_OTHER,
  CUSTOMER_SOURCES,
  CUSTOMER_TYPE_INDIVIDUAL,
  CUSTOMER_TYPES,
} from "../constants/customer.constants.js";

export const createCustomerSchema = Joi.object({
  fullName: Joi.string().trim().min(2).max(150).required().messages({
    "string.empty": "Full name is required",
    "string.min": "Full name must contain at least 2 characters",
    "string.max": "Full name cannot exceed 150 characters",
    "any.required": "Full name is required",
  }),

  nic: Joi.string().trim().max(20).allow("", null),

  dateOfBirth: Joi.date().max("now").allow(null),

  phone: Joi.string().trim().min(7).max(20).required().messages({
    "string.empty": "Phone number is required",
    "any.required": "Phone number is required",
  }),

  secondaryPhone: Joi.string().trim().min(7).max(20).allow("", null),

  whatsappNumber: Joi.string().trim().min(7).max(20).allow("", null),

  email: Joi.string().trim().email().allow("", null),

  address: Joi.string().trim().max(500).allow("", null),

  city: Joi.string().trim().max(100).allow("", null),

  customerType: Joi.string()
    .valid(...CUSTOMER_TYPES)
    .default(CUSTOMER_TYPE_INDIVIDUAL),

  source: Joi.string()
    .valid(...CUSTOMER_SOURCES)
    .default(CUSTOMER_SOURCE_OTHER),

  lastContactDate: Joi.date().allow(null),

  nextFollowUpDate: Joi.date().allow(null),

  followUpNote: Joi.string().trim().max(1000).allow("", null),

  notes: Joi.string().trim().max(3000).allow("", null),

  isActive: Joi.boolean().default(true),
});

export const updateCustomerSchema = Joi.object({
  fullName: Joi.string().trim().min(2).max(150),

  nic: Joi.string().trim().max(20).allow("", null),

  dateOfBirth: Joi.date().max("now").allow(null),

  phone: Joi.string().trim().min(7).max(20),

  secondaryPhone: Joi.string().trim().min(7).max(20).allow("", null),

  whatsappNumber: Joi.string().trim().min(7).max(20).allow("", null),

  email: Joi.string().trim().email().allow("", null),

  address: Joi.string().trim().max(500).allow("", null),

  city: Joi.string().trim().max(100).allow("", null),

  customerType: Joi.string().valid(...CUSTOMER_TYPES),

  source: Joi.string().valid(...CUSTOMER_SOURCES),

  lastContactDate: Joi.date().allow(null),

  nextFollowUpDate: Joi.date().allow(null),

  followUpNote: Joi.string().trim().max(1000).allow("", null),

  notes: Joi.string().trim().max(3000).allow("", null),

  isActive: Joi.boolean(),
})
  .min(1)
  .messages({
    "object.min": "At least one field is required to update customer",
  });

export const customerIdSchema = Joi.object({
  id: Joi.string().hex().length(24).required().messages({
    "string.hex": "Invalid customer ID",
    "string.length": "Invalid customer ID",
    "any.required": "Customer ID is required",
  }),
});

export const getCustomersQuerySchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),

  limit: Joi.number().integer().min(1).max(100).default(20),

  search: Joi.string().trim().allow("", null),

  customerType: Joi.string()
    .valid(...CUSTOMER_TYPES)
    .allow("", null),

  source: Joi.string()
    .valid(...CUSTOMER_SOURCES)
    .allow("", null),

  isActive: Joi.boolean(),
});
