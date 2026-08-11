import mongoose from "mongoose";

import {
  CUSTOMER_COMPANIES,
  CUSTOMER_INSURANCE_TYPES,
  INSURANCE_STATUS,
} from "../constants/customer.constants.js";

const motorDetailsSchema = new mongoose.Schema(
  {
    registrationNumber: {
      type: String,
      trim: true,
      uppercase: true,
    },

    vehicleType: {
      type: String,
      trim: true,
    },

    make: {
      type: String,
      trim: true,
    },

    model: {
      type: String,
      trim: true,
    },

    manufactureYear: {
      type: Number,
      min: 1900,
    },

    chassisNumber: {
      type: String,
      trim: true,
      uppercase: true,
    },

    engineNumber: {
      type: String,
      trim: true,
      uppercase: true,
    },

    usageType: {
      type: String,
      trim: true,
    },

    valuation: {
      type: Number,
      min: 0,
    },

    valuationDate: {
      type: Date,
    },

    isLeased: {
      type: Boolean,
      default: false,
    },

    leasingCompany: {
      type: String,
      trim: true,
    },
  },
  {
    _id: false,
  },
);

const propertyDetailsSchema = new mongoose.Schema(
  {
    propertyType: {
      type: String,
      trim: true,
    },

    address: {
      type: String,
      trim: true,
    },

    city: {
      type: String,
      trim: true,
    },

    buildingValue: {
      type: Number,
      min: 0,
    },

    contentsValue: {
      type: Number,
      min: 0,
    },

    valuation: {
      type: Number,
      min: 0,
    },

    valuationDate: {
      type: Date,
    },

    constructionType: {
      type: String,
      trim: true,
    },

    constructionYear: {
      type: Number,
      min: 1800,
    },
  },
  {
    _id: false,
  },
);

const healthDetailsSchema = new mongoose.Schema(
  {
    planType: {
      type: String,
      trim: true,
    },

    numberOfMembers: {
      type: Number,
      min: 1,
    },

    coverageLimit: {
      type: Number,
      min: 0,
    },

    relationshipType: {
      type: String,
      trim: true,
    },

    remarks: {
      type: String,
      trim: true,
    },
  },
  {
    _id: false,
  },
);

const marineDetailsSchema = new mongoose.Schema(
  {
    cargoType: {
      type: String,
      trim: true,
    },

    transportMode: {
      type: String,
      trim: true,
    },

    origin: {
      type: String,
      trim: true,
    },

    destination: {
      type: String,
      trim: true,
    },

    vesselName: {
      type: String,
      trim: true,
    },

    shipmentReference: {
      type: String,
      trim: true,
    },

    cargoValue: {
      type: Number,
      min: 0,
    },
  },
  {
    _id: false,
  },
);

const travelDetailsSchema = new mongoose.Schema(
  {
    destination: {
      type: String,
      trim: true,
    },

    departureDate: {
      type: Date,
    },

    returnDate: {
      type: Date,
    },

    numberOfTravellers: {
      type: Number,
      min: 1,
    },

    travelPurpose: {
      type: String,
      trim: true,
    },

    coverageLimit: {
      type: Number,
      min: 0,
    },
  },
  {
    _id: false,
  },
);

const casualtyDetailsSchema = new mongoose.Schema(
  {
    coverageType: {
      type: String,
      trim: true,
    },

    occupation: {
      type: String,
      trim: true,
    },

    businessType: {
      type: String,
      trim: true,
    },

    numberOfEmployees: {
      type: Number,
      min: 0,
    },

    liabilityLimit: {
      type: Number,
      min: 0,
    },

    riskDescription: {
      type: String,
      trim: true,
    },
  },
  {
    _id: false,
  },
);

const insuranceSchema = new mongoose.Schema(
  {
    customerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Customer",
      required: true,
      index: true,
    },

    insuranceType: {
      type: String,
      enum: CUSTOMER_INSURANCE_TYPES,
      required: true,
      index: true,
    },

    productCode: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      index: true,
    },

    productName: {
      type: String,
      required: true,
      trim: true,
    },

    insuranceCompany: {
      type: String,
      enum: CUSTOMER_COMPANIES,
      trim: true,
      index: true,
    },

    policyNumber: {
      type: String,
      trim: true,
      index: true,
    },

    proposalNumber: {
      type: String,
      trim: true,
    },

    premiumAmount: {
      type: Number,
      min: 0,
    },

    insuredValue: {
      type: Number,
      min: 0,
    },

    startDate: {
      type: Date,
    },

    expiryDate: {
      type: Date,
      index: true,
    },

    status: {
      type: String,
      enum: INSURANCE_STATUS,
      default: "active",
      index: true,
    },

    description: {
      type: String,
      trim: true,
    },

    motorDetails: {
      type: motorDetailsSchema,
      default: undefined,
    },

    propertyDetails: {
      type: propertyDetailsSchema,
      default: undefined,
    },

    healthDetails: {
      type: healthDetailsSchema,
      default: undefined,
    },

    marineDetails: {
      type: marineDetailsSchema,
      default: undefined,
    },

    travelDetails: {
      type: travelDetailsSchema,
      default: undefined,
    },

    casualtyDetails: {
      type: casualtyDetailsSchema,
      default: undefined,
    },

    notes: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  },
);

insuranceSchema.index({
  insuranceType: 1,
  productCode: 1,
});

insuranceSchema.index({
  expiryDate: 1,
  status: 1,
});

insuranceSchema.index({
  "motorDetails.registrationNumber": 1,
});

insuranceSchema.index({
  "motorDetails.chassisNumber": 1,
});

export default mongoose.model("Insurance", insuranceSchema);
