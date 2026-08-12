// export function requireAuth(req, res, next) {

//   const header = req.headers.authorization || "";

//   const token = header.startsWith("Bearer ")
//     ? header.slice(7)
//     : null;

//   if (!token) {
//     return res.status(401).json({
//       message: "Access token required"
//     });
//   }

//   try {

//     req.user = jwt.verify(
//       token,
//       process.env.JWT_ACCESS_SECRET
//     );

//     next();

//   } catch {

//     return res.status(401).json({
//       message: "Invalid or expired access token"
//     });

//   }
// }

import jwt from "jsonwebtoken";

export function requireAuth(req, res, next) {
  const header = req.headers.authorization || "";

  const token = header.startsWith("Bearer ")
    ? header.slice(7)
    : null;

  if (!token) {
    return res.status(401).json({
      message: "Access token required",
    });
  }

  try {
    req.user = jwt.verify(
      token,
      process.env.JWT_ACCESS_SECRET
    );

    console.log("Authenticated user:", req.user);

    next();

  } catch (error) {
    console.log("JWT ERROR:", error.message);

    return res.status(401).json({
      message: "Invalid or expired access token",
      error: error.message,
    });
  }
}