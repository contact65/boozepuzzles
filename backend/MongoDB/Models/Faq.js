import monoose from "mongoose";

const faqSchema = new monoose.Schema(
  {
    question: {
      type: String,
      required: true,
    },
    answer: {
      type: String,
      required: true,
    },
    order: {
      type: Number,
      required: true,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = monoose.models.Faq || monoose.model("Faq", faqSchema);
