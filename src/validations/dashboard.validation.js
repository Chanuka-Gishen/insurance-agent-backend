import Joi from "joi";

export const dashboardFollowUpsQuerySchema = Joi.object({
  type: Joi.string().valid("today", "overdue").default("today"),

  limit: Joi.number().integer().min(1).max(50).default(5),
});

export const dashboardRenewalsQuerySchema = Joi.object({
  days: Joi.number().integer().min(1).max(365).default(30),

  limit: Joi.number().integer().min(1).max(50).default(5),
});
