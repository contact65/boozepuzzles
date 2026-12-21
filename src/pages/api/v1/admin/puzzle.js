import verifyAdmin from "../../../../../backend/Middlewares/verifyAdmin";
import dbConnect from "../../../../../backend/MongoDB/dbConnect";
import Puzzle from "../../../../../backend/MongoDB/Models/Puzzle";

dbConnect();
const handler = async (req, res) => {
  const { method } = req;
  const { puzzle_id } = req.query;

  switch (method) {
    case "GET":
      try {
        if (req.user === "admin") {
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
        } else {
          res.status(401).json({ success: false, error: "Access not allowed" });
        }
      } catch (error) {
        res.status(400).json({ success: false, error: error.message });
      }
      break;
    case "POST":
      try {
        if (req.user === "admin") {
          const result = await Puzzle.create(req.body);
          if (result) {
            res
              .status(200)
              .json({ success: true, message: "Puzzle created succesfully." });
          } else {
            res
              .status(400)
              .json({ success: false, error: "Something went wrong!" });
          }
        } else {
          res.status(401).json({ success: false, error: "Access not allowed" });
        }
      } catch (error) {
        res.status(400).json({ success: false, error: error.message });
      }
      break;
    case "PUT":
      try {
        if (req.user === "admin") {
          const result = await Puzzle.findByIdAndUpdate(
            { _id: puzzle_id },
            req.body
          );
          if (result) {
            res.status(200).json({ success: true, data: result });
          } else {
            res
              .status(400)
              .json({ success: false, error: "Something went wrong!" });
          }
        } else {
          res.status(401).json({ success: false, error: "Access not allowed" });
        }
      } catch (error) {
        res.status(400).json({ success: false, error: error.message });
      }
      break;
    case "DELETE":
      try {
        if (req.user === "admin") {
          const result = await Puzzle.deleteOne({ _id: puzzle_id });
          if (result) {
            res.status(200).json({ success: true, data: result });
          } else {
            res
              .status(400)
              .json({ success: false, error: "Something went wrong!" });
          }
        } else {
          res.status(401).json({ success: false, error: "Access not allowed" });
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

export default verifyAdmin(handler);
