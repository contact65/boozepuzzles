import verifyAdmin from "../../../../../backend/Middlewares/verifyAdmin";
import dbConnect from "../../../../../backend/MongoDB/dbConnect";
import Bag from "../../../../../backend/MongoDB/Models/Bag";

dbConnect();
const handler = async (req, res) => {
  const { method } = req;
  const { bagId } = req.query;

  switch (method) {
    case "POST":
      if (bagId !== "0") {
        try {
          if (req.user === "admin") {
            const result = await Bag.updateOne({ _id: bagId }, req.body, {
              upsert: true,
            });
            if (result) {
              res.status(200).json({ success: true, data: result });
            } else {
              res
                .status(400)
                .json({ success: false, error: "Something went wrong" });
              yarn;
            }
          } else {
            res
              .status(401)
              .json({ success: false, error: "Access not allowed" });
          }
        } catch (error) {
          console.log(error);
          res
            .status(400)
            .json({ success: false, error: "Something went wrong" });
        }
      } else {
        try {
          if (req.user === "admin") {
            const result = await Bag.create(req.body);
            if (result) {
              res.status(200).json({ success: true, data: result });
            } else {
              res
                .status(400)
                .json({ success: false, error: "Something went wrong" });
              yarn;
            }
          } else {
            res
              .status(401)
              .json({ success: false, error: "Access not allowed" });
          }
        } catch (error) {
          console.log(error);
          res
            .status(400)
            .json({ success: false, error: "Something went wrong" });
        }
      }
      return;

      break;

    case "GET":
      try {
        if (req.user === "admin") {
          const result = await Bag.find({});
          if (result) {
            res.status(200).json({ success: true, data: result });
          } else {
            res
              .status(400)
              .json({ success: false, error: "Something went wrong" });
          }
        } else {
          res.status(401).json({ success: false, error: "Access not allowed" });
        }
      } catch (error) {
        console.log(error);
        res.status(400).json({ success: false, error: "Something went wrong" });
      }
      break;

    default:
      break;
  }
};
export default verifyAdmin(handler);
