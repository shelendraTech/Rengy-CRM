import express from "express";

import { listActivities } from "../controllers/activityController.js";

import { requireAuth } from "../middleware/auth.js";


const router = express.Router();

router.get(
  "/",
  requireAuth,
  listActivities
);


export default router;