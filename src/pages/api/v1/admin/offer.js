import verifyAdmin from "../../../../../backend/Middlewares/verifyAdmin";
import dbConnect from "../../../../../backend/MongoDB/dbConnect";
import Offer from "../../../../../backend/MongoDB/Models/Offer";

dbConnect();
const handler = async (req, res) => {
  const { method } = req;
  const { page, limit, search, id } = req.query;
  const startIndex = (page - 1) * limit;
  const expireDay = req.body.expire_at;
  const expireDate = new Date(expireDay);
  switch (method) {
    case "POST":
      try {
        if (req.user === "admin") {
          const result = await Offer.create({
            ...req.body,
            expire_at: expireDate.getTime(),
          });
          if (result) {
            res.status(200).json({ success: true, message: "Offer created" });
          } else {
            res
              .status(400)
              .json({ success: false, error: "Something went wrong" });
          }
        } else {
          res.status(401).json({ success: false, error: "Access not allowed" });
        }
      } catch (error) {
        res.status(400).json({ success: false, error });
      }
      break;
    case "PUT":
      try {
        if (req.user === "admin") {
          const result = await Offer.updateOne(
            {
              _id: id,
            },
            {
              ...req.body,
              expire_at: expireDate.getTime(),
            }
          );
          if (result) {
            res.status(200).json({ success: true, message: "Offer created" });
          } else {
            res
              .status(400)
              .json({ success: false, error: "Something went wrong" });
          }
        } else {
          res.status(401).json({ success: false, error: "Access not allowed" });
        }
      } catch (error) {
        res.status(400).json({ success: false, error });
      }
      break;

    // Get offers
    case "GET":
      try {
        if (req.user === "admin") {
          const totalOffers = await Offer.countDocuments({});
          const result = await Offer.find({
            title: { $regex: search, $options: "i" },
          })
            .sort({ expire_at: 1 })
            .skip(startIndex)
            .limit(limit);
          if (result) {
            res.status(200).json({
              success: true,
              current_page: parseInt(page),
              total_pages: Math.ceil(totalOffers / limit),
              total_offers: totalOffers,
              data: result,
            });
          } else {
            res
              .status(400)
              .json({ success: false, error: "Something went wrong" });
          }
        } else {
          res.status(401).json({ success: false, error: "Access not allowed" });
        }
      } catch (error) {
        res.status(400).json({ success: false, error });
      }
      break;

    // Delete offer
    case "DELETE":
      try {
        if (req.user === "admin") {
          const result = await Offer.findByIdAndDelete(id);
          if (result) {
            res.status(200).json({ success: true, message: "Offer deleted" });
          } else {
            res
              .status(400)
              .json({ success: false, error: "Something went wrong" });
          }
        } else {
          res.status(401).json({ success: false, error: "Access not allowed" });
        }
      } catch (error) {
        res.status(400).json({ success: false, error });
      }
      break;

    default:
      res.status(400).json({ success: false, error: "Something went wrong" });
      break;
  }
};

export default verifyAdmin(handler);
