import verifyAdmin from "../../../../../backend/Middlewares/verifyAdmin";
import dbConnect from "../../../../../backend/MongoDB/dbConnect";
import Faq from "../../../../../backend/MongoDB/Models/Faq";

dbConnect();
const handler = async (req, res) => {
  const { method } = req;
  const { faqId } = req.query;

  switch (method) {
    case "GET":
      try {
        if (req.user === "admin") {
          const result = await Faq.find(
            {},
            {
              question: 1,
              answer: 1,
              order: 1,
            }
          ).sort({ order: 1 });
          if (result) {
            res.status(200).json({ success: true, data: result });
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
    case "POST":
      try {
        if (req.user === "admin") {
          const result = await Faq.create(req.body);
          if (result) {
            res.status(200).json({ success: true, data: result });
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
        if (req.user === "admin") {
          const result = await Faq.findByIdAndUpdate({ _id: faqId }, req.body);
          if (result) {
            res.status(200).json({ success: true, data: result });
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
    case "DELETE":
      try {
        if (req.user === "admin") {
          const result = await Faq.deleteOne({ _id: faqId });
          if (result) {
            res.status(200).json({ success: true, data: result });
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
    default:
      res.status(400).json({ success: false, error: "No method specified" });
      break;
  }
};

export default verifyAdmin(handler);
