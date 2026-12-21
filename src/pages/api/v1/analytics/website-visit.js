import Analytics from '../../../../../backend/MongoDB/Models/Analytics';
import dbConnect from '../../../../../backend/MongoDB/dbConnect';

dbConnect();

const handler = async (req, res) => {
  const { method } = req;

  switch (method) {
    case 'POST':
      try {
        const todayMidnight = new Date(new Date().setUTCHours(0, 0, 0, 0));

        let analyticsDoc = await Analytics.findOneAndUpdate(
          { type: 'website' },
          { $setOnInsert: { type: 'website', events: [] } },
          { new: true, upsert: true }
        );

        let event = analyticsDoc.events.find(
          (e) =>
            e.date.toISOString().slice(0, 10) ===
            todayMidnight.toISOString().slice(0, 10)
        );

        if (!event) {
          analyticsDoc.events.push({
            date: todayMidnight,
            eventType: 'websiteVisit',
            clicks: 1,
          });
        } else {
          event.clicks++;
        }

        await analyticsDoc.save();

        res
          .status(200)
          .json({ success: true, message: 'Event recorded successfully' });
      } catch (error) {
        console.error('Error updating website analytics:', error);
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

export default handler;
