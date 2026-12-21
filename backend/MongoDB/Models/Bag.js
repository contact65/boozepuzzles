import monoose from "mongoose";

const bafSchema = new monoose.Schema(
  {
    start: {
      type: String,
      required: true,
    },
    end: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = monoose.models.Bag || monoose.model("Bag", bafSchema);
