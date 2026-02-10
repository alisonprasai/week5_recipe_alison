import { Request, Response } from "express";
import mongoose from "mongoose";
import receipeModel from "../models/receipe.model";

const getSingleRecipe = async (req: Request, res: Response) => {
  const recipeId = req.params.id;

  const recipeData = await receipeModel.findOne({
    _id: recipeId,
  });

  res.status(200).json({
    status: "Request successful",
    data: recipeData,
  });
};

export default getSingleRecipe;
