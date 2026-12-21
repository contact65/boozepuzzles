import monoose from "mongoose";
const passangerSchema = new monoose.Schema(
  {
    id: String,
    uuid: String,
    firstName: String,
    lastName: String,
    dateOfBirth: String,
    phoneNumber: String,
    email: {
      type: String,
      unique: true,
      index: true,
      required: true,
    },
    role: {
      type: String,
      default: "customer",
      enum: ["customer", "admin", "moderator"],
      required: true,
    },
    confirmationCode: String,
    bookingId: Number,
    offers_used: [
      {
        offer_id: String,
        status: String,
        used_at: Number,
      },
    ],
  },
  {
    timestamps: true,
  }
);

module.exports =
  monoose.models.Passanger || monoose.model("Passanger", passangerSchema);
