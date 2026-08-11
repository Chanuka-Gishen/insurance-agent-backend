import Customer from "../models/customer.model.js";
import Insurance from "../models/insurance.model.js";

import { INSURANCE_PRODUCTS } from "../constants/insurance-products.constants.js";

const TYPE_DETAIL_FIELDS = [
  "motorDetails",
  "propertyDetails",
  "healthDetails",
  "marineDetails",
  "travelDetails",
  "casualtyDetails",
];

const getDetailField = (insuranceType) => {
  const map = {
    motor: "motorDetails",
    property: "propertyDetails",
    health: "healthDetails",
    marine: "marineDetails",
    travel: "travelDetails",
    casualty: "casualtyDetails",
  };

  return map[insuranceType];
};

const validateProductForType = (insuranceType, productCode) => {
  const products = INSURANCE_PRODUCTS[insuranceType] || [];

  return products.some((product) => product.code === productCode);
};

const normalizeInsuranceDetails = (data, insuranceType) => {
  const validDetailField = getDetailField(insuranceType);

  const normalized = {
    ...data,
  };

  TYPE_DETAIL_FIELDS.forEach((field) => {
    if (field !== validDetailField) {
      normalized[field] = undefined;
    }
  });

  return normalized;
};

export const createCustomerInsurance = async (req, res) => {
  try {
    const { customerId } = req.validated.params;
    const data = req.validated.body;

    const customerExists = await Customer.exists({
      _id: customerId,
    });

    if (!customerExists) {
      return res.status(404).json({
        responseCode: 404,
        responseMessage: "Customer not found",
      });
    }

    const isValidProduct = validateProductForType(
      data.insuranceType,
      data.productCode,
    );

    if (!isValidProduct) {
      return res.status(400).json({
        responseCode: 400,
        responseMessage:
          "Selected product does not belong to the selected insurance type",
      });
    }

    const insurance = await Insurance.create({
      ...data,
      customerId,
    });

    return res.status(201).json({
      responseCode: 201,
      responseMessage: "Insurance information created successfully",
      response: {
        insurance,
      },
    });
  } catch (error) {
    console.error("Create customer insurance error:", error);

    return res.status(500).json({
      responseCode: 500,
      responseMessage: "Internal server error",
    });
  }
};

export const getCustomerInsurances = async (req, res) => {
  try {
    const { customerId } = req.validated.params;

    const {
      page,
      limit,
      search,
      insuranceType,
      productCode,
      insuranceCompany,
      status,
    } = req.validated.query;

    const customerExists = await Customer.exists({
      _id: customerId,
    });

    if (!customerExists) {
      return res.status(404).json({
        responseCode: 404,
        responseMessage: "Customer not found",
      });
    }

    const filter = {
      customerId,
    };

    if (insuranceType) {
      filter.insuranceType = insuranceType;
    }

    if (productCode) {
      filter.productCode = productCode;
    }

    if (insuranceCompany) {
      filter.insuranceCompany = insuranceCompany;
    }

    if (status) {
      filter.status = status;
    }

    if (search) {
      filter.$or = [
        {
          policyNumber: {
            $regex: search,
            $options: "i",
          },
        },
        {
          proposalNumber: {
            $regex: search,
            $options: "i",
          },
        },
        {
          productName: {
            $regex: search,
            $options: "i",
          },
        },
        {
          description: {
            $regex: search,
            $options: "i",
          },
        },
        {
          "motorDetails.registrationNumber": {
            $regex: search,
            $options: "i",
          },
        },
      ];
    }

    const skip = (page - 1) * limit;

    const [insurances, total] = await Promise.all([
      Insurance.find(filter)
        .sort({
          expiryDate: 1,
          createdAt: -1,
        })
        .skip(skip)
        .limit(limit)
        .lean(),

      Insurance.countDocuments(filter),
    ]);

    return res.status(200).json({
      responseCode: 200,
      responseMessage: "Customer insurance information retrieved successfully",
      response: {
        insurances,

        pagination: {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit),
        },
      },
    });
  } catch (error) {
    console.error("Get customer insurances error:", error);

    return res.status(500).json({
      responseCode: 500,
      responseMessage: "Internal server error",
    });
  }
};

export const getCustomerInsuranceById = async (req, res) => {
  try {
    const { customerId, insuranceId } = req.validated.params;

    const insurance = await Insurance.findOne({
      _id: insuranceId,
      customerId,
    }).lean();

    if (!insurance) {
      return res.status(404).json({
        responseCode: 404,
        responseMessage: "Insurance information not found",
      });
    }

    return res.status(200).json({
      responseCode: 200,
      responseMessage: "Insurance information retrieved successfully",
      response: insurance,
    });
  } catch (error) {
    console.error("Get customer insurance error:", error);

    return res.status(500).json({
      responseCode: 500,
      responseMessage: "Internal server error",
    });
  }
};

export const updateCustomerInsurance = async (req, res) => {
  try {
    const { customerId, insuranceId } = req.validated.params;

    const data = req.validated.body;

    const existingInsurance = await Insurance.findOne({
      _id: insuranceId,
      customerId,
    });

    if (!existingInsurance) {
      return res.status(404).json({
        responseCode: 404,
        responseMessage: "Insurance information not found",
      });
    }

    const insuranceType = data.insuranceType || existingInsurance.insuranceType;

    const productCode = data.productCode || existingInsurance.productCode;

    const isValidProduct = validateProductForType(insuranceType, productCode);

    if (!isValidProduct) {
      return res.status(400).json({
        responseCode: 400,
        responseMessage:
          "Selected product does not belong to the selected insurance type",
      });
    }

    const detailField = getDetailField(insuranceType);

    const mergedDetails = data[detailField] || existingInsurance[detailField];

    if (!mergedDetails) {
      return res.status(400).json({
        responseCode: 400,
        responseMessage: `${detailField} is required for ${insuranceType} insurance`,
      });
    }

    const normalizedData = normalizeInsuranceDetails(data, insuranceType);

    const insurance = await Insurance.findOneAndUpdate(
      {
        _id: insuranceId,
        customerId,
      },
      normalizedData,
      {
        returnDocument: true,
        runValidators: true,
      },
    );

    return res.status(200).json({
      responseCode: 200,
      responseMessage: "Insurance information updated successfully",
      response: insurance,
    });
  } catch (error) {
    console.error("Update customer insurance error:", error);

    return res.status(500).json({
      responseCode: 500,
      responseMessage: "Internal server error",
    });
  }
};

export const deleteCustomerInsurance = async (req, res) => {
  try {
    const { customerId, insuranceId } = req.validated.params;

    const insurance = await Insurance.findOneAndDelete({
      _id: insuranceId,
      customerId,
    });

    if (!insurance) {
      return res.status(404).json({
        responseCode: 404,
        responseMessage: "Insurance information not found",
      });
    }

    return res.status(200).json({
      responseCode: 200,
      responseMessage: "Insurance information deleted successfully",
    });
  } catch (error) {
    console.error("Delete customer insurance error:", error);

    return res.status(500).json({
      responseCode: 500,
      responseMessage: "Internal server error",
    });
  }
};

export const getInsurances = async (req, res) => {
  try {
    const {
      page,
      limit,
      search,
      customerId,
      insuranceType,
      productCode,
      insuranceCompany,
      status,
      expiryFrom,
      expiryTo,
      startFrom,
      startTo,
      sortBy,
      sortOrder,
    } = req.validated.query;

    const filter = {};

    if (customerId) {
      filter.customerId = customerId;
    }

    if (insuranceType) {
      filter.insuranceType = insuranceType;
    }

    if (productCode) {
      filter.productCode = productCode;
    }

    if (insuranceCompany) {
      filter.insuranceCompany = insuranceCompany;
    }

    if (status) {
      filter.status = status;
    }

    if (expiryFrom || expiryTo) {
      filter.expiryDate = {};

      if (expiryFrom) {
        filter.expiryDate.$gte = new Date(expiryFrom);
      }

      if (expiryTo) {
        filter.expiryDate.$lte = new Date(expiryTo);
      }
    }

    if (startFrom || startTo) {
      filter.startDate = {};

      if (startFrom) {
        filter.startDate.$gte = new Date(startFrom);
      }

      if (startTo) {
        filter.startDate.$lte = new Date(startTo);
      }
    }

    if (search) {
      filter.$or = [
        {
          policyNumber: {
            $regex: search,
            $options: "i",
          },
        },
        {
          proposalNumber: {
            $regex: search,
            $options: "i",
          },
        },
        {
          productName: {
            $regex: search,
            $options: "i",
          },
        },
        {
          description: {
            $regex: search,
            $options: "i",
          },
        },
        {
          "motorDetails.registrationNumber": {
            $regex: search,
            $options: "i",
          },
        },
        {
          "motorDetails.chassisNumber": {
            $regex: search,
            $options: "i",
          },
        },
        {
          "propertyDetails.address": {
            $regex: search,
            $options: "i",
          },
        },
        {
          "marineDetails.shipmentReference": {
            $regex: search,
            $options: "i",
          },
        },
      ];
    }

    const skip = (page - 1) * limit;

    const sort = {
      [sortBy]: sortOrder === "asc" ? 1 : -1,
    };

    const [insurances, total] = await Promise.all([
      Insurance.find(filter)
        .populate(
          "customerId",
          "fullName phone secondaryPhone whatsappNumber nic email",
        )
        .sort(sort)
        .skip(skip)
        .limit(limit)
        .lean(),

      Insurance.countDocuments(filter),
    ]);

    return res.status(200).json({
      responseCode: 200,
      responseMessage: "Insurance information retrieved successfully",
      response: {
        insurances,

        pagination: {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit),
        },
      },
    });
  } catch (error) {
    console.error("Get insurances error:", error);

    return res.status(500).json({
      responseCode: 500,
      responseMessage: "Internal server error",
    });
  }
};

export const getInsuranceById = async (req, res) => {
  try {
    const { id } = req.validated.params;

    const insurance = await Insurance.findById(id)
      .populate(
        "customerId",
        "fullName phone secondaryPhone whatsappNumber nic email address city",
      )
      .lean();

    if (!insurance) {
      return res.status(404).json({
        responseCode: 404,
        responseMessage: "Insurance information not found",
      });
    }

    return res.status(200).json({
      responseCode: 200,
      responseMessage: "Insurance information retrieved successfully",
      response: insurance,
    });
  } catch (error) {
    console.error("Get insurance by ID error:", error);

    return res.status(500).json({
      responseCode: 500,
      responseMessage: "Internal server error",
    });
  }
};
