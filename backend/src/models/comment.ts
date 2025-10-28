import mongoose, { Schema } from "mongoose";
import { CommentType } from "../shared/types";

const commentSchema = new mongoose.Schema<CommentType>({
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    hotelId: { type: Schema.Types.ObjectId, ref: 'Hotel', required: true },
    content: { type: String, required: true },
});

const Comment = mongoose.model<CommentType>("Comment", commentSchema);
export default Comment;