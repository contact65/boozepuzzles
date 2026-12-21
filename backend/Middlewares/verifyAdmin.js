import dbConnect from "../MongoDB/dbConnect";
import Passanger from "../MongoDB/Models/Passanger";
import jwt from "jsonwebtoken";

dbConnect();

const verifyAdmin = (handler) => {
  return async (req, res) => {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) {
      return res.status(401).json({ success: false, error: "Unauthorized!" });
    }

    try {
      const decodedUser = jwt.verify(token, process.env.JWT_SECRET);
      if (decodedUser) {
        const user = await Passanger.findOne({ _id: decodedUser.id });
        if (user && user.role === "admin") {
          req.user = user.role;
        } else {
          return res
            .status(401)
            .json({ success: false, error: "Access not allowed" });
        }
      } else {
        return res
          .status(400)
          .json({ success: false, error: "Invalid user token!" });
      }
    } catch (error) {
      console.log(error);
      return res.status(400).json({ error: "Invalid user token!" });
    }

    return handler(req, res);
  };
};

export default verifyAdmin;
