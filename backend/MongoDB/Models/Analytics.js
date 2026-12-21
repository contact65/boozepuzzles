import mongoose from 'mongoose';

const analyticsSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      required: true,
      enum: ['offer', 'website'],
    },
    offerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Offer',
      required: function () {
        return this.type === 'offer';
      },
    },
    events: [
      {
        date: {
          type: Date,
          required: true,
        },
        eventType: {
          type: String,
          required: true,
          enum: ['offerClick', 'offerRedeemed', 'websiteVisit'],
        },
        clicks: {
          type: Number,
          required: true,
          default: 0,
        },
      },
    ],
  },
  {
    timestamps: false,
  }
);

module.exports =
  mongoose.models.Analytics || mongoose.model('Analytics', analyticsSchema);
