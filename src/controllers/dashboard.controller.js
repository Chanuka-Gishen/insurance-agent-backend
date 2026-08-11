import Customer from "../models/customer.model.js";
import Insurance from "../models/insurance.model.js";

const getStartOfDay = () => {
  const date = new Date();
  date.setHours(0, 0, 0, 0);

  return date;
};

const getEndOfDay = () => {
  const date = new Date();
  date.setHours(23, 59, 59, 999);

  return date;
};

const addDays = (date, days) => {
  const result = new Date(date);
  result.setDate(result.getDate() + days);

  return result;
};

export const getDashboardSummary = async (req, res) => {
  try {
    const startOfToday = getStartOfDay();
    const endOfToday = getEndOfDay();

    const thirtyDaysFromToday = addDays(endOfToday, 30);

    const [
      todayFollowUps,
      overdueFollowUps,
      expiringWithin30Days,
      activeCustomers,
    ] = await Promise.all([
      Customer.countDocuments({
        isActive: true,

        nextFollowUpDate: {
          $gte: startOfToday,
          $lte: endOfToday,
        },
      }),

      Customer.countDocuments({
        isActive: true,

        nextFollowUpDate: {
          $lt: startOfToday,
        },
      }),

      Insurance.countDocuments({
        status: "active",

        expiryDate: {
          $gte: startOfToday,
          $lte: thirtyDaysFromToday,
        },
      }),

      Customer.countDocuments({
        isActive: true,
      }),
    ]);

    return res.status(200).json({
      responseCode: 200,
      responseMessage: "Dashboard summary retrieved successfully",
      response: {
        todayFollowUps,
        overdueFollowUps,
        expiringWithin30Days,
        activeCustomers,
      },
    });
  } catch (error) {
    console.error("Get dashboard summary error:", error);

    return res.status(500).json({
      responseCode: 500,
      responseMessage: "Internal server error",
    });
  }
};

export const getDashboardFollowUps = async (req, res) => {
  try {
    const { type, limit } = req.validated.query;

    const startOfToday = getStartOfDay();
    const endOfToday = getEndOfDay();

    const filter = {
      isActive: true,
    };

    if (type === "today") {
      filter.nextFollowUpDate = {
        $gte: startOfToday,
        $lte: endOfToday,
      };
    }

    if (type === "overdue") {
      filter.nextFollowUpDate = {
        $lt: startOfToday,
      };
    }

    const [customers, total] = await Promise.all([
      Customer.find(filter)
        .select(
          [
            "fullName",
            "phone",
            "secondaryPhone",
            "whatsappNumber",
            "nic",
            "nextFollowUpDate",
            "lastContactDate",
            "followUpNote",
            "customerType",
            "source",
            "isActive",
          ].join(" "),
        )
        .sort({
          nextFollowUpDate: 1,
        })
        .limit(limit)
        .lean(),

      Customer.countDocuments(filter),
    ]);

    return res.status(200).json({
      responseCode: 200,
      responseMessage: "Dashboard follow-ups retrieved successfully",
      response: {
        customers,
        total,
      },
    });
  } catch (error) {
    console.error("Get dashboard follow-ups error:", error);

    return res.status(500).json({
      responseCode: 500,
      responseMessage: "Internal server error",
    });
  }
};

export const getDashboardRenewals = async (req, res) => {
  try {
    const { days, limit } = req.validated.query;

    const startOfToday = getStartOfDay();

    const endDate = addDays(getEndOfDay(), days);

    const filter = {
      status: "active",

      expiryDate: {
        $gte: startOfToday,
        $lte: endDate,
      },
    };

    const [insurances, total] = await Promise.all([
      Insurance.find(filter)
        .select(
          [
            "customerId",
            "insuranceType",
            "productCode",
            "productName",
            "insuranceCompany",
            "policyNumber",
            "proposalNumber",
            "premiumAmount",
            "insuredValue",
            "startDate",
            "expiryDate",
            "status",
            "motorDetails",
            "propertyDetails",
            "healthDetails",
            "marineDetails",
            "travelDetails",
            "casualtyDetails",
          ].join(" "),
        )
        .populate(
          "customerId",
          ["fullName", "phone", "secondaryPhone", "whatsappNumber", "nic"].join(
            " ",
          ),
        )
        .sort({
          expiryDate: 1,
        })
        .limit(limit)
        .lean(),

      Insurance.countDocuments(filter),
    ]);

    return res.status(200).json({
      responseCode: 200,
      responseMessage: "Dashboard renewals retrieved successfully",
      response: {
        insurances,
        total,
      },
    });
  } catch (error) {
    console.error("Get dashboard renewals error:", error);

    return res.status(500).json({
      responseCode: 500,
      responseMessage: "Internal server error",
    });
  }
};
