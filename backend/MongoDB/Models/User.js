import monoose from "mongoose";

const userSchema = new monoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      unique: true,
      index: true,
      required: true,
    },

    password: {
      type: "String",
      required: true,
    },
    role: {
      type: String,
      default: "customer",
      enum: ["customer", "admin", "moderator"],
      required: true,
    },
    ticket_number: {
      type: String,
      required: false,
    },
    bag_number: {
      type: Number,
      required: true,
      unique: true,
      index: true,
    },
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

module.exports = monoose.models.User || monoose.model("User", userSchema);
