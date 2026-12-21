import verifyUser from '../../../../../backend/Middlewares/verifyUser';
import Analytics from '../../../../../backend/MongoDB/Models/Analytics';
import dbConnect from '../../../../../backend/MongoDB/dbConnect';

dbConnect();

const handler = async (req, res) => {
  const { method } = req;

  switch (method) {
    case 'POST':
      try {
        const { eventType, offerId } = req.body;
        const todayMidnight = new Date(new Date().setUTCHours(0, 0, 0, 0));

        let analyticsDoc = await Analytics.findOneAndUpdate(
          { type: 'offer', offerId },
          { $setOnInsert: { type: 'offer', offerId, events: [] } },
          { new: true, upsert: true }
        );

        const eventIndex = analyticsDoc.events.findIndex(
          (e) =>
            e.eventType === eventType &&
            e.date.toISOString() === todayMidnight.toISOString()
        );

        if (eventIndex === -1) {
          analyticsDoc.events.push({
            date: todayMidnight,
            eventType: eventType,
            clicks: 1,
          });
        } else {
          analyticsDoc.events[eventIndex].clicks++;
        }

        await analyticsDoc.save();
        res
          .status(200)
          .json({ success: true, message: 'Event recorded successfully' });
      } catch (error) {
        console.error('Error updating offer analytics:', error);
        res.status(400).json({ success: false, error: error.message });
      }
      break;
    default:
      res
        .status(400)
        .json({ success: false, error: 'Invalid method specified' });
      break;
  }
};

export default verifyUser(handler);
