import Customer from "../models/customer.model.js";

export const createCustomer = async (req, res) => {
  try {
    const existingCustomer = await Customer.findOne({
      nic: req.validated.body.nic,
    });

    if (existingCustomer) {
      return res.status(400).json({
        responseCode: 400,
        responseMessage: "Customer already exists",
      });
    }

    const customer = await Customer.create(req.validated.body);

    return res.status(201).json({
      responseCode: 201,
      responseMessage: "Customer created successfully",
      response: customer,
    });
  } catch (error) {
    console.error("Create customer error:", error);

    return res.status(500).json({
      responseCode: 500,
      responseMessage: "Internal server error",
    });
  }
};

export const getCustomers = async (req, res) => {
  try {
    const { page, limit, search, customerType, source, isActive } =
      req.validated.query;

    const filter = {};

    if (customerType) {
      filter.customerType = customerType;
    }

    if (source) {
      filter.source = source;
    }

    if (isActive !== undefined) {
      filter.isActive = isActive;
    }

    if (search) {
      filter.$or = [
        {
          fullName: {
            $regex: search,
            $options: "i",
          },
        },
        {
          phone: {
            $regex: search,
            $options: "i",
          },
        },
        {
          secondaryPhone: {
            $regex: search,
            $options: "i",
          },
        },
        {
          whatsappNumber: {
            $regex: search,
            $options: "i",
          },
        },
        {
          nic: {
            $regex: search,
            $options: "i",
          },
        },
        {
          email: {
            $regex: search,
            $options: "i",
          },
        },
      ];
    }

    const skip = (page - 1) * limit;

    const [customers, total] = await Promise.all([
      Customer.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),

      Customer.countDocuments(filter),
    ]);

    const totalPages = Math.ceil(total / limit);

    return res.status(200).json({
      responseCode: 200,
      responseMessage: "Customers retrieved successfully",
      response: {
        customers,
        pagination: {
          page,
          limit,
          total,
          totalPages,
        },
      },
    });
  } catch (error) {
    console.error("Get customers error:", error);

    return res.status(500).json({
      responseCode: 500,
      responseMessage: "Internal server error",
    });
  }
};

export const getCustomerById = async (req, res) => {
  try {
    const { id } = req.validated.params;

    const customer = await Customer.findById(id).lean();

    if (!customer) {
      return res.status(404).json({
        responseCode: 404,
        responseMessage: "Customer not found",
      });
    }

    return res.status(200).json({
      responseCode: 200,
      responseMessage: "Customer retrieved successfully",
      response: customer,
    });
  } catch (error) {
    console.error("Get customer by ID error:", error);

    return res.status(500).json({
      responseCode: 500,
      responseMessage: "Internal server error",
    });
  }
};

export const updateCustomer = async (req, res) => {
  try {
    const { id } = req.validated.params;

    const customer = await Customer.findByIdAndUpdate(id, req.validated.body, {
      returnDocument: true,
      runValidators: true,
    });

    if (!customer) {
      return res.status(404).json({
        responseCode: 404,
        responseMessage: "Customer not found",
      });
    }

    return res.status(200).json({
      responseCode: 200,
      responseMessage: "Customer updated successfully",
      response: customer,
    });
  } catch (error) {
    console.error("Update customer error:", error);

    return res.status(500).json({
      responseCode: 500,
      responseMessage: "Internal server error",
    });
  }
};

export const deleteCustomer = async (req, res) => {
  try {
    const { id } = req.validated.params;

    const customer = await Customer.findByIdAndDelete(id);

    if (!customer) {
      return res.status(404).json({
        responseCode: 404,
        responseMessage: "Customer not found",
      });
    }

    return res.status(200).json({
      responseCode: 200,
      responseMessage: "Customer deleted successfully",
    });
  } catch (error) {
    console.error("Delete customer error:", error);

    return res.status(500).json({
      responseCode: 500,
      responseMessage: "Internal server error",
    });
  }
};
