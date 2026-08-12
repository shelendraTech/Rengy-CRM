import Contact from "../models/Contact.model.js";
import ActivityLog from "../models/ActivityLog.model.js";



export const listContacts = async (req, res, next) => {
  try {
    
    const page = Math.max(
      Number(req.query.page) || 1,
      1
    );
    const limit = 10;

    const skip = (page - 1) * limit;

    
    const search = (req.query.search || "").trim();

    
    const status = req.query.status;

    
    const filter = {
      owner: req.user.sub,
    };

    
    if (search) {
      filter.$or = [
        {
          name: {
            $regex: search,
            $options: "i",
          },
        },
        {
          email: {
            $regex: search,
            $options: "i",
          },
        },
      ];
    }

    
    if (
      status &&
      ["Lead", "Prospect", "Customer"].includes(status)
    ) {
      filter.status = status;
    }

    const [contacts, total] = await Promise.all([
      Contact.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),

      Contact.countDocuments(filter),
    ]);

    const totalPages = Math.ceil(
      total / limit
    );

    return res.status(200).json({
      data: contacts,

      pagination: {
        page,
        limit,
        total,
        totalPages,
      },
    });

  } catch (error) {
    next(error);
  }
};




export const getContact = async (req, res, next) => {
  try {

    const contact = await Contact.findOne({
      _id: req.params.id,
      owner: req.user.sub,
    });

    if (!contact) {
      return res.status(404).json({
        message: "Contact not found",
      });
    }

    return res.status(200).json({
      data: contact,
    });

  } catch (error) {
    next(error);
  }
};




export const createContact = async (req, res, next) => {
  try {

    const contact = await Contact.create({
      ...req.body,

      // Current logged-in user
      owner: req.user.sub,
    });

    // Activity Log
    await ActivityLog.create({
      user: req.user.sub,

      action: "ADD",

      contact: contact._id,

      contactName: contact.name,

      metadata: {
        email: contact.email,
      },
    });

    return res.status(201).json({
      message: "Contact created successfully",

      data: contact,
    });

  } catch (error) {
    next(error);
  }
};




export const updateContact = async (req, res, next) => {
  try {

    const contact = await Contact.findOneAndUpdate(
      {
        _id: req.params.id,

        // Important:
        // User can update only his own contact
        owner: req.user.sub,
      },

      req.body,

      {
        new: true,
        runValidators: true,
      }
    );

    if (!contact) {
      return res.status(404).json({
        message: "Contact not found",
      });
    }

    // Activity Log
    await ActivityLog.create({
      user: req.user.sub,

      action: "EDIT",

      contact: contact._id,

      contactName: contact.name,

      metadata: {
        email: contact.email,
      },
    });

    return res.status(200).json({
      message: "Contact updated successfully",

      data: contact,
    });

  } catch (error) {
    next(error);
  }
};


// =========================
// DELETE CONTACT
// =========================

export const deleteContact = async (req, res, next) => {
  try {

    const contact = await Contact.findOneAndDelete({
      _id: req.params.id,

      // Important:
      // User can delete only his own contact
      owner: req.user.sub,
    });

    if (!contact) {
      return res.status(404).json({
        message: "Contact not found",
      });
    }

    // Activity Log
    await ActivityLog.create({
      user: req.user.sub,

      action: "DELETE",
      contact: null,
      contactName: contact.name,
      metadata: {
        deletedContactId:
          contact._id.toString(),

        email: contact.email,
      },
    });

    return res.status(200).json({
      message: "Contact deleted successfully",
    });

  } catch (error) {
    next(error);
  }
};