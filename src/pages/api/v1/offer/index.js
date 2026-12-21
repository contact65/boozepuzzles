import verifyUser from "../../../../../backend/Middlewares/verifyUser";
import dbConnect from "../../../../../backend/MongoDB/dbConnect";
import Offer from "../../../../../backend/MongoDB/Models/Offer";

dbConnect();
const handler = async (req, res) => {
  const { method } = req;
  const { single, id } = req.query;
  const today = new Date().getTime();
  const user = req.user;
  const filteredOffers = user.offers_used.filter(
    (offer) => offer.status === "redeemed" || offer.used_at < today
  );

  const offerIds = filteredOffers.map((offer) => offer.offer_id);

  switch (method) {
    case "POST":
      try {
        if (single && id) {
          const offer = await Offer.findOne(
            {
              _id: id,
              expire_at: { $gte: today },
            },
            {
              __v: 0,
              createdAt: 0,
              updatedAt: 0,
              used_times: 0,
              used_by: 0,
              status: 0,
            }
          );
          if (offer) {
            res.status(200).json({ success: true, data: offer });
          } else {
            zz;
            res
              .status(400)
              .json({ success: false, error: "Something went wrong" });
          }
        } else {
          const { day, offerType, selectType } = req.body;

          let query = {
            expire_at: { $gte: today },
            _id: { $nin: offerIds },
            delivery_method: { $regex: offerType, $options: "i" },
          };

          if (selectType.length) {
            query.category = { $in: selectType };
          }

          if (day.length && day.length !== 7) {
            query.days = { $in: day };
          }

          const offers = await Offer.find(query, {
            __v: 0,
            createdAt: 0,
            updatedAt: 0,
            used_times: 0,
            used_by: 0,
            status: 0,
          });

          if (offers) {
            res.status(200).json({ success: true, data: offers });
          } else {
            res
              .status(400)
              .json({ success: false, error: "Something went wrong" });
          }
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

export default verifyUser(handler);
