import { Response } from "express";
import { AuthRequest } from "../middlewares/authMiddleware.js";

// Generate Post
// POST /api/posts/generate
export const generatePost = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {
    
};
export const getGenerations = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {

};

// Get Posts
export const getPosts = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {

};

export const schedulePost = async (
  req: AuthRequest,
  res: Response,
): Promise<void> => {

};
