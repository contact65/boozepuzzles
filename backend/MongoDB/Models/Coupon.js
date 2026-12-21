import monoose from "mongoose";

const couponSchema = new monoose.Schema(
  {
    Code: {
      type: String,
      required: true,
    },
    used: {
      type: Number,
      required: true,
    },
    usuable: {
      type: Number,
      required: true,
      default: 0,
    },
    users: {
      type: Array,
      required: true,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = monoose.models.Coupon || monoose.model("Coupon", couponSchema);
