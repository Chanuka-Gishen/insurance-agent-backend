import Joi from "joi";

import {
  CUSTOMER_COMPANIES,
  CUSTOMER_INSURANCE_TYPES,
  INSURANCE_STATUS,
} from "../constants/customer.constants.js";

import { INSURANCE_PRODUCTS } from "../constants/insurance-products.constants.js";

const objectId = Joi.string().hex().length(24);

const motorDetailsSchema = Joi.object({
  registrationNumber: Joi.string().trim().max(50).allow("", null),

  vehicleType: Joi.string().trim().max(100).allow("", null),

  make: Joi.string().trim().max(100).allow("", null),

  model: Joi.string().trim().max(100).allow("", null),

  manufactureYear: Joi.number()
    .integer()
    .min(1900)
    .max(new Date().getFullYear() + 1)
    .allow(null),

  chassisNumber: Joi.string().trim().max(100).allow("", null),

  engineNumber: Joi.string().trim().max(100).allow("", null),

  usageType: Joi.string().trim().max(100).allow("", null),

  valuation: Joi.number().min(0).allow(null),

  valuationDate: Joi.date().allow(null),

  isLeased: Joi.boolean().default(false),

  leasingCompany: Joi.string().trim().max(200).allow("", null),
});

const propertyDetailsSchema = Joi.object({
  propertyType: Joi.string().trim().max(100).allow("", null),

  address: Joi.string().trim().max(500).allow("", null),

  city: Joi.string().trim().max(100).allow("", null),

  buildingValue: Joi.number().min(0).allow(null),

  contentsValue: Joi.number().min(0).allow(null),

  valuation: Joi.number().min(0).allow(null),

  valuationDate: Joi.date().allow(null),

  constructionType: Joi.string().trim().max(100).allow("", null),

  constructionYear: Joi.number()
    .integer()
    .min(1800)
    .max(new Date().getFullYear() + 1)
    .allow(null),
});

const healthDetailsSchema = Joi.object({
  planType: Joi.string().trim().max(100).allow("", null),

  numberOfMembers: Joi.number().integer().min(1).allow(null),

  coverageLimit: Joi.number().min(0).allow(null),

  relationshipType: Joi.string().trim().max(100).allow("", null),

  remarks: Joi.string().trim().max(1000).allow("", null),
});

const marineDetailsSchema = Joi.object({
  cargoType: Joi.string().trim().max(150).allow("", null),

  transportMode: Joi.string().trim().max(100).allow("", null),

  origin: Joi.string().trim().max(200).allow("", null),

  destination: Joi.string().trim().max(200).allow("", null),

  vesselName: Joi.string().trim().max(200).allow("", null),

  shipmentReference: Joi.string().trim().max(150).allow("", null),

  cargoValue: Joi.number().min(0).allow(null),
});

const travelDetailsSchema = Joi.object({
  destination: Joi.string().trim().max(300).allow("", null),

  departureDate: Joi.date().allow(null),

  returnDate: Joi.date().min(Joi.ref("departureDate")).allow(null),

  numberOfTravellers: Joi.number().integer().min(1).allow(null),

  travelPurpose: Joi.string().trim().max(150).allow("", null),

  coverageLimit: Joi.number().min(0).allow(null),
});

const casualtyDetailsSchema = Joi.object({
  coverageType: Joi.string().trim().max(150).allow("", null),

  occupation: Joi.string().trim().max(150).allow("", null),

  businessType: Joi.string().trim().max(150).allow("", null),

  numberOfEmployees: Joi.number().integer().min(0).allow(null),

  liabilityLimit: Joi.number().min(0).allow(null),

  riskDescription: Joi.string().trim().max(1000).allow("", null),
});

const validateProduct = (value, helpers) => {
  const { insuranceType, productCode } = value;

  if (!insuranceType || !productCode) {
    return value;
  }

  const products = INSURANCE_PRODUCTS[insuranceType] || [];

  const product = products.find((item) => item.code === productCode);

  if (!product) {
    return helpers.message({
      custom: `Invalid productCode for insurance type ${insuranceType}`,
    });
  }

  return value;
};

export const createInsuranceSchema = Joi.object({
  insuranceType: Joi.string()
    .valid(...CUSTOMER_INSURANCE_TYPES)
    .required(),

  productCode: Joi.string().trim().lowercase().required(),

  productName: Joi.string().trim().max(200).required(),

  insuranceCompany: Joi.string()
    .valid(...CUSTOMER_COMPANIES)
    .allow("", null),

  policyNumber: Joi.string().trim().max(100).allow("", null),

  proposalNumber: Joi.string().trim().max(100).allow("", null),

  premiumAmount: Joi.number().min(0).allow(null),

  insuredValue: Joi.number().min(0).allow(null),

  startDate: Joi.date().allow(null),

  expiryDate: Joi.date().min(Joi.ref("startDate")).allow(null),

  status: Joi.string().valid(...INSURANCE_STATUS),

  description: Joi.string().trim().max(2000).allow("", null),

  motorDetails: Joi.when("insuranceType", {
    is: "motor",
    then: motorDetailsSchema.required(),
    otherwise: Joi.forbidden(),
  }),

  propertyDetails: Joi.when("insuranceType", {
    is: "property",
    then: propertyDetailsSchema.required(),
    otherwise: Joi.forbidden(),
  }),

  healthDetails: Joi.when("insuranceType", {
    is: "health",
    then: healthDetailsSchema.required(),
    otherwise: Joi.forbidden(),
  }),

  marineDetails: Joi.when("insuranceType", {
    is: "marine",
    then: marineDetailsSchema.required(),
    otherwise: Joi.forbidden(),
  }),

  travelDetails: Joi.when("insuranceType", {
    is: "travel",
    then: travelDetailsSchema.required(),
    otherwise: Joi.forbidden(),
  }),

  casualtyDetails: Joi.when("insuranceType", {
    is: "casualty",
    then: casualtyDetailsSchema.required(),
    otherwise: Joi.forbidden(),
  }),

  notes: Joi.string().trim().max(3000).allow("", null),
}).custom(validateProduct);

export const updateInsuranceSchema = Joi.object({
  insuranceType: Joi.string().valid(...CUSTOMER_INSURANCE_TYPES),

  productCode: Joi.string().trim().lowercase(),

  productName: Joi.string().trim().max(200),

  insuranceCompany: Joi.string()
    .valid(...CUSTOMER_COMPANIES)
    .allow("", null),

  policyNumber: Joi.string().trim().max(100).allow("", null),

  proposalNumber: Joi.string().trim().max(100).allow("", null),

  premiumAmount: Joi.number().min(0).allow(null),

  insuredValue: Joi.number().min(0).allow(null),

  startDate: Joi.date().allow(null),

  expiryDate: Joi.date().allow(null),

  status: Joi.string().valid(...INSURANCE_STATUS),

  description: Joi.string().trim().max(2000).allow("", null),

  motorDetails: motorDetailsSchema,

  propertyDetails: propertyDetailsSchema,

  healthDetails: healthDetailsSchema,

  marineDetails: marineDetailsSchema,

  travelDetails: travelDetailsSchema,

  casualtyDetails: casualtyDetailsSchema,

  notes: Joi.string().trim().max(3000).allow("", null),
})
  .min(1)
  .messages({
    "object.min": "At least one field is required to update insurance",
  });

export const customerInsuranceParamsSchema = Joi.object({
  customerId: objectId.required(),

  insuranceId: objectId.optional(),
});

export const insuranceIdSchema = Joi.object({
  id: objectId.required(),
});

export const getCustomerInsurancesQuerySchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),

  limit: Joi.number().integer().min(1).max(100).default(20),

  search: Joi.string().trim().allow("", null),

  insuranceType: Joi.string()
    .valid(...CUSTOMER_INSURANCE_TYPES)
    .allow("", null),

  productCode: Joi.string().trim().lowercase().allow("", null),

  insuranceCompany: Joi.string()
    .valid(...CUSTOMER_COMPANIES)
    .allow("", null),

  status: Joi.string()
    .valid(...INSURANCE_STATUS)
    .allow("", null),
});

export const getInsurancesQuerySchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),

  limit: Joi.number().integer().min(1).max(100).default(20),

  search: Joi.string().trim().allow("", null),

  customerId: objectId.allow("", null),

  insuranceType: Joi.string()
    .valid(...CUSTOMER_INSURANCE_TYPES)
    .allow("", null),

  productCode: Joi.string().trim().lowercase().allow("", null),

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
