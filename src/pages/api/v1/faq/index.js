import verifyUser from "../../../../../backend/Middlewares/verifyUser";
import dbConnect from "../../../../../backend/MongoDB/dbConnect";
import Faq from "../../../../../backend/MongoDB/Models/Faq";

dbConnect();
const handler = async (req, res) => {
  const { method } = req;

  switch (method) {
    case "GET":
      try {
        const faqs = await Faq.find({}).sort({ order: 1 });
        res.status(200).json({ success: true, data: faqs });
      } catch (error) {
        res.status(400).json({ success: false, error });
      }
      break;

    default:
      res.status(400).json({ success: false, error: "Something went wrong" });
      break;
  }
};

export default verifyUser(handler);
