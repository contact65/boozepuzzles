import verifyAdmin from "../../../../../backend/Middlewares/verifyAdmin";
import dbConnect from "../../../../../backend/MongoDB/dbConnect";
import Passanger from "../../../../../backend/MongoDB/Models/Passanger";
import Offer from "../../../../../backend/MongoDB/Models/Offer";

dbConnect();
const handler = async (req, res) => {
  const { method } = req;

  switch (method) {
    case "GET":
      try {
        if (req.user === "admin") {
          //get total users
          const totalUsers = await Passanger.countDocuments({});
          //get total admin role have in users
          const totalAdmin = await Passanger.countDocuments({ role: "admin" });
          //get Total offers
          const totalOffers = await Offer.countDocuments({});

          res.status(200).json({
            success: true,
            data: {
              totalUsers,
              totalAdmin,
              totalOffers,
            },
          });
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
