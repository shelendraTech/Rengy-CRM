import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.model.js";
import {
  signAccessToken,
  signRefreshToken,
  hashToken,
} from "../utils/tokens.js";

// Cookie options
const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  maxAge: 7 * 24 * 60 * 60 * 1000,
};



export const signup = async (req, res, next) => {
  try {

    const { name, email, password, role } = req.body;

    // Check existing user
    const existingUser = await User.findOne({
      email: email.toLowerCase(),
    });

    if (existingUser) {
      return res.status(409).json({
        message: "Email already registered",
      });
    }

    // Hash password
    const saltRounds = bcrypt.genSaltSync(10);
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Create user
    const user = await User.create({
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
      role: role || "user",
    });

    // Generate tokens
    const accessToken = signAccessToken(user);
    const refreshToken = signRefreshToken(user);

    // Store hashed refresh token
    user.refreshTokenHash = hashToken(refreshToken);

    await user.save();

    // Store refresh token in cookie
    res.cookie(
      "refreshToken",
      refreshToken,
      cookieOptions
    );

    return res.status(201).json({
      message: "Signup successful",
      accessToken,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });

  } catch (error) {
    next(error);
  }
};




export const signin = async (req, res, next) => {
  try {

    const { email, password } = req.body;


    const user = await User.findOne({
      email: email.toLowerCase(),
    });

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    // Compare password
    const isPasswordValid = await bcrypt.compare(
      password,
      user.password
    );

    if (!isPasswordValid) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    // Generate tokens
    const accessToken = signAccessToken(user);
    const refreshToken = signRefreshToken(user);

    // Save hashed refresh token
    user.refreshTokenHash = hashToken(refreshToken);

    await user.save();

    // Refresh token cookie
    res.cookie(
      "refreshToken",
      refreshToken,
      cookieOptions
    );

    return res.status(200).json({
      message: "Login successful",

      accessToken,

      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });

  } catch (error) {
    next(error);
  }
};


export const refresh = async (req, res, next) => {
  try {

    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken) {
      return res.status(401).json({
        message: "Refresh token required",
      });
    }

    // Verify refresh token
    const decoded = jwt.verify(
      refreshToken,
      process.env.JWT_REFRESH_SECRET
    );

    // Find user
    const user = await User.findById(decoded.sub);

    if (!user) {
      return res.status(401).json({
        message: "Invalid refresh token",
      });
    }

    // Compare stored hash
    const tokenHash = hashToken(refreshToken);

    if (user.refreshTokenHash !== tokenHash) {
      return res.status(401).json({
        message: "Invalid refresh token",
      });
    }

    // Generate new tokens
    const newAccessToken = signAccessToken(user);
    const newRefreshToken = signRefreshToken(user);

    // Rotate refresh token
    user.refreshTokenHash = hashToken(
      newRefreshToken
    );

    await user.save();

    // Set new refresh token
    res.cookie(
      "refreshToken",
      newRefreshToken,
      cookieOptions
    );

    return res.status(200).json({
      accessToken: newAccessToken,

      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });

  } catch (error) {

    return res.status(401).json({
      message: "Invalid or expired refresh token",
    });

  }
};



export const logout = async (req, res, next) => {
  try {

    const refreshToken = req.cookies.refreshToken;

    if (refreshToken) {

      try {

        const decoded = jwt.verify(
          refreshToken,
          process.env.JWT_REFRESH_SECRET
        );

        await User.findByIdAndUpdate(
          decoded.sub,
          {
            refreshTokenHash: null,
          }
        );

      } catch (error) {
         console.error("Error during logout:", error);
      }
    }

    // Remove cookie
    res.clearCookie(
      "refreshToken",
      cookieOptions
    );

    return res.status(200).json({
      message: "Logout successful",
    });

  } catch (error) {
    next(error);
  }
};


// =========================
// GET CURRENT USER
// =========================

export const me = async (req, res, next) => {
  try {

    const user = await User.findById(
      req.user.sub
    ).select("-password -refreshTokenHash");

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    return res.status(200).json({
      user,
    });

  } catch (error) {
    next(error);
  }
};