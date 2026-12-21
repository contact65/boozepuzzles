import verifyUser from "../../../../../backend/Middlewares/verifyUser";
import Passanger from "../../../../../backend/MongoDB/Models/Passanger";

const handler = async (req, res) => {
  const { method } = req;
  const { id } = req.query;
  const offer = {
    offer_id: id,
    status: "initiated",
    used_at: new Date(Date.now() + 1000 * 60 * 15).getTime(),
  };

  const currentTime = new Date().getTime();

  switch (method) {
    case "POST":
      try {
        const user = await Passanger.findOne({ _id: req.user._id });
        if (user.offers_used.some((offer) => offer?.offer_id === id)) {
          res
            .status(400)
            .json({ success: false, error: "Offer already redeemed" });
        } else {
          const updatedUser = await Passanger.findOneAndUpdate(
            { _id: req.user._id },
            { $push: { offers_used: offer } },
            { new: true }
          );
          if (updatedUser) {
            res.status(200).json({ success: true, message: "Offer redeemed" });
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
    case "PUT":
      /* Change status from initiated to redemeeded */
      try {
        const exisTingOffer = await Passanger.findOne({
          _id: req.user._id,
          "offers_used.offer_id": id,
        }).select("offers_used");
        const theOfferToUse = exisTingOffer.offers_used.find(
          (of) => of.offer_id === id
        );
        const theOfferUsedAt = theOfferToUse.used_at;
        const theOfferStatus = theOfferToUse.status;
        if (theOfferUsedAt >= currentTime && theOfferStatus !== "redeemed") {
          const updatedUser = await Passanger.findOneAndUpdate(
            {
              _id: req.user._id,
              "offers_used.offer_id": id,
            },
            { $set: { "offers_used.$.status": "redeemed" } },
            { new: true }
          );
          if (updatedUser) {
            res.status(200).json({
              success: true,
              message: "Offer redeemed",
            });
          } else {
            res.status(400).json({
              success: false,
              error: "Something went wrong!",
            });
          }
        } else {
          res.status(400).json({
            success: false,
            error: "Offer has expired or already redeemed.",
          });
        }
      } catch (error) {
        res.status(400).json({ success: false, error });
      }
      break;
    case "DELETE":
      /* Delete an offer used item from user offer_used property */

      try {
        const exisTingOffer = await Passanger.findOne({
          _id: req.user._id,
          "offers_used.offer_id": id,
        }).select("offers_used");
        const theOfferToUse = exisTingOffer.offers_used.find(
          (of) => of.offer_id === id
        );
        const theOfferUsedAt = theOfferToUse.used_at;
        const theOfferStatus = theOfferToUse.status;

        if (theOfferUsedAt >= currentTime && theOfferStatus !== "redeemed") {
          const updatedUser = await Passanger.findOneAndUpdate(
            {
              _id: req.user._id,
              "offers_used.offer_id": id,
            },
            { $pull: { offers_used: { offer_id: id } } },
            { new: true }
          );

          if (updatedUser) {
            res.status(200).json({ success: true, message: "Offer deleted" });
          } else {
            res.status(400).json({
              success: false,
              error: "something went wrong.",
            });
          }
        } else {
          res.status(400).json({
            success: false,
            error: "Offer has expired or already redeemed.",
          });
        }
      } catch (error) {
        res.status(400).json({ success: false, error });
      }

      break;

    default:
      break;
  }
};

export default verifyUser(handler);
