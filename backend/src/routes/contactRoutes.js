import express from "express";
import {
  listContacts,
  getContact,
  createContact,
  updateContact,
  deleteContact,
} from "../controllers/contactController.js";


import { requireAuth } from "../middleware/auth.js";
import { contactValidator } from "../validators/contact.js";

import { validate } from "../middleware/validate.js";

// Create Router
const router = express.Router();



router.get("/", requireAuth, listContacts);

router.get("/:id", requireAuth, getContact);

router.post("/",requireAuth, contactValidator,validate, createContact);

router.put("/:id", requireAuth, contactValidator,validate, updateContact);

router.delete("/:id", requireAuth, deleteContact);

export default router;
