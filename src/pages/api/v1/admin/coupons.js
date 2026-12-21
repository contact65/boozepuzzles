import verifyAdmin from '../../../../../backend/Middlewares/verifyAdmin';
import Coupon from '../../../../../backend/MongoDB/Models/Coupon';
import dbConnect from '../../../../../backend/MongoDB/dbConnect';

dbConnect();

const handler = async (req, res) => {
  const { method, body } = req;

  switch (method) {
    case 'POST':
      try {
        if (req.user === 'admin') {
          const lines = body.split('\n');
          const headers = lines[0].split(',');
          const codeIndex = headers.indexOf('Code');
          const statusIndex = headers.indexOf('Status');

          if (codeIndex === -1 || statusIndex === -1) {
            throw new Error(
              'CSV data does not contain columns for "Code" and "Status"'
            );
          }

          const existingCoupons = await Coupon.find({}, 'Code');

          const existingCodes = existingCoupons.map(coupon => coupon.Code);

          const couponsToInsert = [];

          for (let i = 1; i < lines.length; i++) {
            const data = lines[i].split(',');
            const code = codeIndex !== -1 ? data[codeIndex]?.trim() : null;
            const status =
              statusIndex !== -1 ? data[statusIndex]?.trim() : null;

            if (!code || !status) {
              continue;
            }
            if (existingCodes.includes(code)) {
              continue; // If the code exists, skip inserting
            }

            const couponData = {
              Code: code,
              used: status === 'available' ? 0 : 0,
              usuable: status === 'available' ? 1 : 0,
              users: [],
            };

            couponsToInsert.push(couponData);
          }

          await Coupon.insertMany(couponsToInsert);

          res.status(200).json({ success: true, message: 'Upload Successful' });
        } else {
          res.status(401).json({ success: false, error: 'Access not allowed' });
        }
      } catch (error) {
        console.error('Error handling file upload:', error);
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
