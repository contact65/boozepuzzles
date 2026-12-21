import dbConnect from "../../../../../backend/MongoDB/dbConnect";
import User from "../../../../../backend/MongoDB/Models/User";
import bcrypt from "bcrypt";
import Bag from "../../../../../backend/MongoDB/Models/Bag";

dbConnect();
const handler = async (req, res) => {
  const { method } = req;

  switch (method) {
    case "POST":
      const { password, role, bag_number, email } = req.body;
      const bags = await Bag.find({});

      if (!bags.length) {
        const saltRounds = 10;
        if (role) {
          return res
            .status(400)
            .json({ success: false, error: "Role is not allowed!" });
        }
        try {
          bcrypt.genSalt(saltRounds, function (err, salt) {
            bcrypt.hash(password, salt, function (err, hash) {
              User.create({
                ...req.body,
                email: email.toLowerCase().trim(),
                password: hash,
              })
                .then(() => {
                  res
                    .status(200)
                    .json({ success: true, data: "User created Succesfully" });
                })
                .catch((err) => {
                  res.status(400).json({ success: false, error: err });
                });
            });
          });
        } catch (error) {
          res.status(400).json({ success: false, error: error });
        }
      } else {
        if (
          bags[0].start <= parseInt(bag_number) &&
          bags[0].end >= parseInt(bag_number)
        ) {
          const saltRounds = 10;
          if (role) {
            return res
              .status(400)
              .json({ success: false, error: "Role is not allowed!" });
          }
          try {
            bcrypt.genSalt(saltRounds, function (err, salt) {
              bcrypt.hash(password, salt, function (err, hash) {
                User.create({ ...req.body, password: hash })
                  .then(() => {
                    res.status(200).json({
                      success: true,
                      data: "User created Succesfully",
                    });
                  })
                  .catch((err) => {
                    res.status(400).json({ success: false, error: err });
                  });
              });
            });
          } catch (error) {
            res.status(400).json({ success: false, error: error });
          }
        } else {
          res
            .status(400)
            .json({ success: false, error: "Invalid bag number!" });
        }
      }

      break;
    default:
      res.status(400).json({ success: false, error: "No method specified" });
      break;
  }
};

export default handler;
