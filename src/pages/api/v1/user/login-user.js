import jwt from "jsonwebtoken";
import User from "../../../../../backend/MongoDB/Models/User";
import Passanger from "../../../../../backend/MongoDB/Models/Passanger";
import dbConnect from "../../../../../backend/MongoDB/dbConnect";
/* import bcrypt from "bcrypt"; */

dbConnect();
const handler = async (req, res) => {
  const { method } = req;

  switch (method) {
    case "POST":
      try {
        const user = await Passanger.findOne({
          email: req.body.email.toLowerCase().trim(),
        });
        if (!user) {
          return res.status(400).json({
            success: false,
            error: "User not found!",
          });
        } else {
          if (user.confirmationCode !== req.body.password) {
            return res.status(400).json({
              success: false,
              error: "Invalid Confirmation Code!",
            });
          } else {
            res.status(200).json({
              success: true,
              token: jwt.sign(
                {
                  id: user._id,
                },
                process.env.JWT_SECRET
              ),
            });
          }
          /* bcrypt.compare(
            req.body.password,
            user.password,
            function (err, result) {
              if (result) {
                res.status(200).json({
                  success: true,
                  token: jwt.sign(
                    {
                      id: user._id,
                    },
                    process.env.JWT_SECRET
                  ),
                });
              } else {
                res
                  .status(400)
                  .json({ success: false, error: "Invalid password!" });
              }
            }
          ); */
        }
      } catch (error) {
        res.status(400).json({ success: false, error: error });
      }
      break;
    case "GET":
      const token = req.headers.authorization?.split(" ")[1];
      try {
        const decodedUser = jwt.verify(token, process.env.JWT_SECRET);
        if (decodedUser.id) {
          const user = await Passanger.findOne(
            { _id: decodedUser.id },
            { uuid: 0, __v: 0, id: 0, updatedAt: 0, confirmationCode: 0 }
          );
          if (user._id) {
            res.status(200).json({ success: true, data: user });
          } else {
            res.status(404).json({ success: false, error: "User not found" });
          }
        } else {
          res.status(400).json({ success: false, error: "Unauthorized" });
        }
      } catch (error) {
        res.status(400).json({ success: false, error: error });
      }
      break;
    default:
      res.status(400).json({ success: false, error: "No method specified" });
      break;
  }
};

export default handler;
