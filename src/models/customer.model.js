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

const customerSchema = new mongoose.Schema(
  {
    // Basic information
    fullName: {
      type: String,
      required: true,
      trim: true,
    },

    nic: {
      type: String,
      trim: true,
      uppercase: true,
    },

    dateOfBirth: {
      type: Date,
    },

    // Contact
    phone: {
      type: String,
      required: true,
      trim: true,
    },

    secondaryPhone: {
      type: String,
      trim: true,
    },

    whatsappNumber: {
      type: String,
      trim: true,
    },

    email: {
      type: String,
      trim: true,
      lowercase: true,
    },

    // Address
    address: {
      type: String,
      trim: true,
    },

    city: {
      type: String,
      trim: true,
    },

    // Sales information
    customerType: {
      type: String,
      enum: CUSTOMER_TYPES,
      default: CUSTOMER_TYPE_INDIVIDUAL,
    },

    source: {
      type: String,
      enum: CUSTOMER_SOURCES,
      default: CUSTOMER_SOURCE_OTHER,
    },

    lastContactDate: {
      type: Date,
    },

    nextFollowUpDate: {
      type: Date,
    },

    followUpNote: {
      type: String,
      trim: true,
    },

    notes: {
      type: String,
      trim: true,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  },
);

export default mongoose.model("Customer", customerSchema);
