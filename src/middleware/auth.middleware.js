import { verifyToken } from "../utils/jwt.util.js";

export const authenticate = async (req, res, next) => {
  try {
    const authorization = req.headers.authorization;

    if (!authorization || !authorization.startsWith("Bearer ")) {
      return res.status(401).json({
        responseCode: 401,
        responseMessage: "Authentication token is required",
      });
    }

    const token = authorization.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        responseCode: 401,
        responseMessage: "Authentication token is required",
      });
    }

    const decoded = verifyToken(token);

    req.user = decoded;

    next();
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return res.status(401).json({
        responseCode: 401,
        responseMessage: "Authentication token has expired",
      });
    }

    if (error.name === "JsonWebTokenError") {
      return res.status(401).json({
        responseCode: 401,
        responseMessage: "Invalid authentication token",
      });
    }

    console.error("Authentication error:", error);

    return res.status(500).json({
      responseCode: 500,
      responseMessage: "Internal server error",
    });
  }
};
