import mongoose from "mongoose";
import {
  CUSTOMER_COMPANIES,
  CUSTOMER_INSURANCE_TYPES,
  CUSTOMER_SOURCE_OTHER,
  CUSTOMER_SOURCES,
  CUSTOMER_TYPE_INDIVIDUAL,
  CUSTOMER_TYPES,
  INSURANCE_STATUS,
} from "../constants/customer.constants.js";

const insuranceSchema = new mongoose.Schema(
  {
    customerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Customer",
      required: true,
      index: true,
    },
    policyNumber: {
      type: String,
      trim: true,
    },

    insuranceType: {
      type: String,
      enum: CUSTOMER_INSURANCE_TYPES,
      required: true,
    },

    insuranceCompany: {
      type: String,
      enum: CUSTOMER_COMPANIES,
      trim: true,
    },

    description: {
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
    },

    status: {
      type: String,
      enum: INSURANCE_STATUS,
      default: "active",
    },

    notes: {
      type: String,
      trim: true,
    },
  },
  {
    _id: true,
    timestamps: true,
  },
);

export default mongoose.model("Insurance", insuranceSchema);
