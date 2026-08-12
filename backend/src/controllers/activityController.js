// import ActivityLog from "../models/ActivityLog.model.js";



// export const listActivities = async (req, res, next) => {
//   try {
//     const activities = await ActivityLog.find({
//       user: req.user.sub,
//     })
//       .sort({
//         createdAt: -1,
//       })
//       .limit(50);

//     return res.status(200).json({
//       data: activities,
//     });
//   } catch (error) {
//     next(error);
//   }
// };


import ActivityLog from "../models/ActivityLog.model.js";

export const listActivities = async (req, res, next) => {
  try {
    const page = Math.max(
      parseInt(req.query.page) || 1,
      1
    );

    const limit = Math.min(
      parseInt(req.query.limit) || 10,
      50
    );

    const skip = (page - 1) * limit;


    // Total activities
    const total = await ActivityLog.countDocuments({
      user: req.user.sub,
    });


    // Activities for current page
    const activities = await ActivityLog.find({
      user: req.user.sub,
    })
      .sort({
        createdAt: -1,
      })
      .skip(skip)
      .limit(limit);


    const totalPages = Math.ceil(
      total / limit
    );


    return res.status(200).json({
      data: activities,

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