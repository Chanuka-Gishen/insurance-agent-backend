export const validate = (schema, source = "body") => {
  return (req, res, next) => {
    try {
      const { error, value } = schema.validate(req[source], {
        abortEarly: true,
        stripUnknown: true,
      });

      if (error) {
        return res.status(400).json({
          responseCode: 400,
          responseMessage: error.details[0].message,
        });
      }

      req[source] = value;

      next();
    } catch (error) {
      console.error("Validation middleware error:", error);

      return res.status(500).json({
        responseCode: 500,
        responseMessage: "Internal server error",
      });
    }
  };
};
