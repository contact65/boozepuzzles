import verifyUser from "../../../../../backend/Middlewares/verifyUser";
import Puzzle from "../../../../../backend/MongoDB/Models/Puzzle";
import dbConnect from "../../../../../backend/MongoDB/dbConnect";

dbConnect();
const handler = async (req, res) => {
  const { method } = req;

  switch (method) {
    case "GET":
      try {
        const result = await Puzzle.find(
          {},
          {
            puzzle: 1,
            instructions: 1,
            title: 1,
          }
        );
        if (result) {
          res.status(200).json({ success: true, data: result });
        } else {
          res
            .status(400)
            .json({ success: false, error: "Something went wrong!" });
        }
      } catch (error) {
        res.status(400).json({ success: false, error: error.message });
      }
      break;
    default:
      res.status(400).json({ success: false, error: "No method specified" });
      break;
  }
};

export default verifyUser(handler);
