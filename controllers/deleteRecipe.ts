import { Request, Response } from "express";
import mongoose from "mongoose";
import receipeModel from "../models/receipe.model";

const deleteRecipe = async (req: Request, res: Response) => {
  const recipeId = req.params.id;

  await receipeModel.deleteOne({
    _id: recipeId,
  });

  res.status(200).json({
    status: "Recipe removed successfully.",
  });
};

export default deleteRecipe;
