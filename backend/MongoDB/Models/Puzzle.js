import monoose from "mongoose";

const puzzleSchema = new monoose.Schema(
  {
    puzzle: {
      type: String,
      required: true,
    },
    instructions: {
      type: [
        {
          title: String,
        },
      ],
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

//add title to schema
puzzleSchema.add({ title: String });
module.exports = monoose.models.Puzzle || monoose.model("Puzzle", puzzleSchema);
