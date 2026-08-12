import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import authRoutes from "./routes/authRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";
import activityRoutes from "./routes/activityRoutes.js";

import {
  notFound,
  errorHandler,
} from "./middleware/errorHandler.js";

console.log("frontend url", process.env.CLIENT_URL);

const allowedOrigins = [
  "http://localhost:5173",
  "https://rengy-crm-4fyo.vercel.app",
];


const app = express();
// app.use(
//   cors({
//     origin: ["http://localhost:5173", "https://rengy-crm-4fyo.vercel.app"],
    
//   })
// );


app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());

app.get("/api/health", (req, res) => {
  res.json({
    message: "CRM API is running shshs",
  });
});




app.use("/api/auth", authRoutes);
app.use("/api/contacts", contactRoutes);
app.use("/api/activities", activityRoutes);

app.use(notFound);

app.use(errorHandler);


export default app;