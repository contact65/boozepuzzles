import monoose from "mongoose";

const offerSchema = new monoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },

    delivery_method: {
      type: String,
      required: true,
    },
    image: {
      type: String,
      required: true,
    },
    /* price: {
      type: Number,
      required: true,
    }, */
    min_order_value: {
      type: Number,
      required: true,
    },
    items: [
      {
        title: {
          type: String,
          required: true,
        },
        time: {
          type: Number,
          required: false,
        },
        quantity: {
          type: Number,
          required: false,
        },
      },
    ],
    expire_at: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      required: true,
      enum: ["active", "inactive", "expired"],
      default: "active",
    },
    used_times: {
      type: Number,
      default: 0,
    },
    category: {
      type: String,
      required: true,
    },
    coupon_code: {
      type: String,
      required: false,
    },
    used_by: [
      {
        id: String,
        used_times: Number,
      },
    ],
    days: [
      {
        type: String,
        required: false,
        default: [],
      },
    ],
    photos_directions_link: {
      type: String,
      required: false,
      default: "#",
    },
    online_offer_website_link: {
      type: String,
      required: false,
      default: "#",
    },
    description: {
      type: String,
      required: false,
    },
  },
  {
    timestamps: true,
  }
);

offerSchema.add({
  price: {
    type: Number,
    required: false,
  },
});

//remove min_order_value
offerSchema.remove("min_order_value");

module.exports = monoose.models.Offer || monoose.model("Offer", offerSchema);
