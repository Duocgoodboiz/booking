import { Request, Response } from "express";
import User from "../models/users";
import Hotel from "../models/hotel";
import Comment from "../models/comment";

export const addCommentController = async (req: Request, res: Response) => {
    const userId = req.userId.toString();
    const { hotelId, content } = req.body;
    // const {} = req.params;
    try {
        const user = await User.findById(userId);
        if (!user) {
            res.status(404).json({ message: "User Not Found!" })
        }
        const hotel = await Hotel.findById(hotelId);
        if (!hotel) {
            res.status(404).json({ message: "Hotel Not Found!" })
        }
        const comment = new Comment({
            userId,
            hotelId,
            content
        })
        const savedComment = await comment.save();

        res.status(201).send(savedComment);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Error from server!" })
    }
}
export const editCommentController = async (req: Request, res: Response) => {
    const commentId = req.params.commentId;
    const { content } = req.body;
    try {
        const comment = await Comment.findByIdAndUpdate(
            commentId,
            {
                content
            },
            {
                new: true
            }
        );
        if (!comment) {
            res.status(404).json({ message: "Comment not found!" })
        } else {
            res.status(201).json(comment)
        }
        
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Error from server!" })
    }
}
export const deletCommentController = async (req: Request, res: Response) => {
    const commentId = req.params.commentId;
    try {
        const comment = await Comment.findByIdAndDelete(commentId);
        if (!comment) {
            res.status(404).json({ message: "Comment not found!" })
        }
        res.status(200).json(comment)
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Error from server!" })
    }
}
export const fetchAllCommentController = async (req: Request, res: Response) => {
    const { hotelId } = req.params;
    try {
        const comments = await Comment.find({hotelId})
            .populate("userId", "firstName lastName")
            .populate("hotelId", "name");
        if (!comments) {
            res.status(404).json({ message: "Comment not found!" })
        }
        res.status(200).json(comments)
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Error from server!" })
    }
}
export const fetchAllCommentsForAdminController = async (req: Request, res: Response) => {
    try {
        const comments = await Comment.find({})
            .populate("userId", "email firstName lastName")
            .populate("hotelId", "name");
        if (!comments) {
            res.status(404).json({ message: "Comment not found!" })
        }
        res.status(200).json(comments)
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Error from server!" })
    }
}