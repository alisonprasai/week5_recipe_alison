import { Request, Response } from "express";
import mongoose from "mongoose";
import receipeModel from "../models/receipe.model";

const createRecipe = async (req: Request, res: Response) => {
  console.log(req.body);

  const recipeName = req.body.item;
  const ingredientList = req.body.ingredients;

  if (!recipeName) {
    return res.status(400).json({
      message: "Recipe name is required.",
    });
  }

  if (!ingredientList) {
    return res.status(400).json({
      message: "Ingredient list must be provided.",
    });
  }

  // create data on model directly
  await receipeModel.create({
    item: recipeName,
    ingredients: ingredientList,
  });

  res.status(200).json({
    status: "Recipe has been successfully created.",
  });
};

export default createRecipe;
