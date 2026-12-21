import verifyAdmin from "../../../../../backend/Middlewares/verifyAdmin";
import dbConnect from "../../../../../backend/MongoDB/dbConnect";
import Passanger from "../../../../../backend/MongoDB/Models/Passanger";

dbConnect();
const handler = async (req, res) => {
  const { method } = req;
  const { page, limit, search, id, purpose } = req.query;
  const startIndex = (page - 1) * limit;

  switch (method) {
    case "GET":
      try {
        if (req.user === "admin") {
          const totalUsers = await Passanger.countDocuments({
            email: { $regex: search, $options: "i" },
          });
          const users = await Passanger.find(
            { email: { $regex: search, $options: "i" } },
            { password: 0, __v: 0, updatedAt: 0 }
          )
            .sort({ role: 1 })
            .skip(startIndex)
            .limit(limit);

          if (users.length) {
            const results = {
              success: true,
              data: users,
              currentPage: parseInt(page),
              totalPages: Math.ceil(totalUsers / limit),
            };
            res.status(200).json(results);
          } else {
            res.status(404).json({ success: false, error: "No users found" });
          }
        } else {
          res.status(401).json({ success: false, error: "Access not allowed" });
        }
      } catch (error) {
        res.status(400).json({ success: false, error: error.message });
      }
      break;
    case "DELETE":
      try {
        if (req.user === "admin") {
          const result = await Passanger.findByIdAndDelete(id);

          if (result) {
            res
              .status(200)
              .json({ success: true, message: "User deleted Succesfully." });
          } else {
            res
              .status(400)
              .json({ success: false, error: "Something went wrong!" });
          }
        } else {
          res.status(401).json({ success: false, error: "Access not allowed" });
        }
      } catch (error) {
        res.status(400).json({ success: false, error: error.message });
      }
      break;
    case "PUT":
      try {
        if (purpose === "deleteAdmin") {
          if (req.user === "admin") {
            //Update user role to admin
            const result = await Passanger.findByIdAndUpdate(id, {
              role: "customer",
            });
            if (result) {
              res
                .status(200)
                .json({ success: true, message: "User updated Succesfully." });
            } else {
              res
                .status(401)
                .json({ success: false, error: "Access not allowed" });
            }
          }
        } else {
          if (req.user === "admin") {
            //Update user role to admin
            const result = await Passanger.findByIdAndUpdate(id, {
              role: "admin",
            });
            if (result) {
              res
                .status(200)
                .json({ success: true, message: "User updated Succesfully." });
            } else {
              res
                .status(401)
                .json({ success: false, error: "Access not allowed" });
            }
          }
        }
      } catch (error) {
        res.status(400).json({ success: false, error: error.message });
      }
      break;
    default:
      res.status(400).json({ success: false, error: "No method specified" });
      break;
  }
};

export default verifyAdmin(handler);
