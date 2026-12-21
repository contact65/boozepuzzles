import verifyAdmin from '../../../../../backend/Middlewares/verifyAdmin';
import Analytics from '../../../../../backend/MongoDB/Models/Analytics';
import dbConnect from '../../../../../backend/MongoDB/dbConnect';

dbConnect();

const handler = async (req, res) => {
  const { method, query } = req;

  switch (method) {
    case 'GET':
      try {
        if (req.user === 'admin') {
          const { startDate, endDate } = query;
          if (!startDate || !endDate) {
            return res.status(400).json({
              success: false,
              error: 'Both startDate and endDate are required query parameters',
            });
          }

          const start = new Date(startDate);
          start.setUTCHours(0, 0, 0, 0);

          const end = new Date(endDate);
          end.setUTCHours(23, 59, 59, 999);

          const allAnalyticsData = await Analytics.find().populate(
            'offerId',
            'title'
          );

          const filteredAnalyticsData = allAnalyticsData
            .map((analytics) => {
              const filteredEvents = analytics.events.filter((event) => {
                const eventDate = new Date(event.date);
                return eventDate >= start && eventDate <= end;
              });

              return {
                ...analytics.toObject(),
                events: filteredEvents,
              };
            })
            .filter((analytics) => analytics.events.length > 0);

          res.status(200).json({ success: true, data: filteredAnalyticsData });
        } else {
          res.status(401).json({ success: false, error: 'Access not allowed' });
        }
      } catch (error) {
        console.error('Error fetching analytics data:', error);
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

export default verifyAdmin(handler);
