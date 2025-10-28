import Comment from "../models/comment";
import { CommentType } from "../shared/types";

export const addCommentService = async (newComment: CommentType) => {
    try {
        const comment = new Comment(newComment)
        await comment.save();
        return (comment)
    } catch (error) {
        console.log(error);
        return {
            message: "Error create comment!"
        }
    }
}