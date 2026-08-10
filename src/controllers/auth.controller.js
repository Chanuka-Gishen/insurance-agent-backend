import bcrypt from "bcrypt";
import { generateToken } from "../utils/jwt.util.js";
import { loginSchema } from "../validations/auth.validation.js";

export const login = async (req, res) => {
  const { username, password } = req.validated.body;

  if (username !== process.env.ADMIN_USERNAME) {
    return res.status(401).json({
      responseCode: 401,
      responseMessage: "Invalid username or password",
    });
  }
  try {
    const isPasswordValid = await bcrypt.compare(
      password,
      process.env.ADMIN_PASSWORD_HASH,
    );

    if (!isPasswordValid) {
      return res.status(401).json({
        responseCode: 401,
        responseMessage: "Invalid username or password",
      });
    }

    const token = generateToken({
      username,
    });

    return res.status(200).json({
      responseCode: 200,
      responseMessage: "Login successful",
      response: {
        token,
      },
    });
  } catch (error) {
    console.error("Login error:", error);

    return res.status(500).json({
      responseCode: 500,
      responseMessage: "Internal server error",
    });
  }
};

export const logout = async (req, res) => {
  try {
    return res.status(200).json({
      responseCode: 200,
      responseMessage: "Logout successful",
    });
  } catch (error) {
    console.error("Logout error:", error);

    return res.status(500).json({
      responseCode: 500,
      responseMessage: "Internal server error",
    });
  }
};
