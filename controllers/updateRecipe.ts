import { Request, Response } from "express";
import mongoose from "mongoose";
import receipeModel from "../models/receipe.model";

const updateRecipe = async (req: Request, res: Response) => {
  const recipeId = req.params.id;
  const { item, ingredients } = req.body;

  await receipeModel.updateOne(
    {
      _id: recipeId,
    },
    {
      item: item,
      ingredients: ingredients,
    }
  );

  res.status(200).json({
    status: "Recipe updated successfully.",
  });
};

export default updateRecipe;
