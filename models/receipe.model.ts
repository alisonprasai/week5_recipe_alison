import mongoose from "mongoose";

// Create a schema with types..
const recipeSchema = new mongoose.Schema({
  item: {
    type: String,
  },

  ingredients: {
    type: [String],
  },
});

const receipeModel = mongoose.model("recipes", recipeSchema);

export default receipeModel;
