import dbConnect from "../../../../../backend/MongoDB/dbConnect";
import Passanger from "../../../../../backend/MongoDB/Models/Passanger";

dbConnect();
const handler = async (req, res) => {
  const { method, body } = req;

  switch (method) {
    case "POST":
      try {
        const passengersToSave = [];

        // Helper function to check if email already exists
        const isEmailUnique = async (email) => {
          const existingPassenger = await Passanger.findOne({ email });
          return !existingPassenger;
        };

        for (const activityBooking of body.activityBookings) {
          for (const pricingCategoryBooking of activityBooking.pricingCategoryBookings) {
            const passengerInfo = pricingCategoryBooking.passengerInfo;
            // Check if email is unique before saving
            if (await isEmailUnique(passengerInfo.email)) {
              const passenger = new Passanger({
                id: passengerInfo.id,
                uuid: passengerInfo.uuid,
                firstName: passengerInfo.firstName,
                lastName: passengerInfo.lastName,
                dateOfBirth: passengerInfo.dateOfBirth,
                phoneNumber: passengerInfo.phoneNumber,
                email: passengerInfo.email,
                confirmationCode: body.confirmationCode,
                bookingId: body.bookingId,
              });
              passengersToSave.push(passenger);
            }
          }
        }

        if (passengersToSave.length > 0) {
          const result = await Passanger.insertMany(passengersToSave);
          res.status(200).json({ success: true, data: result });
        } else {
          console.log("All emails already exist");
          res
            .status(400)
            .json({ success: false, error: "All emails already exist" });
        }
      } catch (error) {
        console.log({
          error: error,
          msg: error.message,
        });
        res.status(400).json({
          success: false,
          error: error.message || error || "Something went wrong",
        });
      }
      break;

    default:
      res.status(400).json({ success: false, error: "Something went wrong" });
      console.log("Something went wrong defaukt");
      break;
  }
};

export default handler;
