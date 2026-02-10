import { Request, Response } from "express";
import mongoose from "mongoose";
import receipeModel from "../models/receipe.model";

const getAllReceipe = async (req: Request, res: Response) => {
  // fetch all records from the model
  const recipeList = await receipeModel.find({});

  res.status(200).json({
    status: "Operation successful",
    total_receipe: recipeList?.length,
    data: recipeList,
  });
};

export default getAllReceipe;
