import jwt from "jsonwebtoken";
import User from "../../../../../backend/MongoDB/Models/User";
import Passanger from "../../../../../backend/MongoDB/Models/Passanger";
import Coupon from "../../../../../backend/MongoDB/Models/Coupon";
import dbConnect from "../../../../../backend/MongoDB/dbConnect";

dbConnect();
const handler = async (req, res) => {
  const { method } = req;

  switch (method) {
    case "POST":
      try {
        //check if user already exists
        const user = await Passanger.findOne({ email: req.body.email });
        if (user) {
          return res
            .status(400)
            .json({ success: false, error: "User already exists!" });
        } else {
          //check if confirmation exists and available to register
          const coupon = await Coupon.findOne({
            Code: req.body.confirmation_code,
          });
          if (coupon) {
            if (coupon.usuable === coupon.used) {
              return res.status(400).json({
                success: false,
                error: "Redemption Code is no longer available!",
              });
            } else {
              const passanger = new Passanger({
                id: "",
                uuid: "",
                firstName: req.body.first_name,
                lastName: req.body.last_name,
                dateOfBirth: "",
                phoneNumber: null,
                email: req.body.email,
                role: "customer",
                confirmationCode: req.body.confirmation_code,
                bookingId: "",
                offers_used: [],
              });
              const result = await passanger.save();

              if (result.email) {
                const coupon = await Coupon.findOne({
                  Code: req.body.confirmation_code,
                });
                coupon.used += 1;
                coupon.users = [...coupon.users, result.email];
                await coupon.save();
              }
              res
                .status(200)
                .json({ success: true, message: "user created successfully." });
            }
          } else {
            return res
              .status(400)
              .json({ success: false, error: "Invalid Redemption Code!" });
          }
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
