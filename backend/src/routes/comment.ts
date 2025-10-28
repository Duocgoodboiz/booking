import { body } from "express-validator";
import express from "express"
import verifyToken from "../middleware/auth";
import authRoles from "../middleware/authRoles";
import { addCommentController, deletCommentController, editCommentController, fetchAllCommentController, fetchAllCommentsForAdminController } from "../controllers/commentController";

const router = express.Router();

router.post('/add-comment', verifyToken, addCommentController);
router.put('/edit-comment/:commentId', verifyToken, editCommentController)
router.delete("/delete-comment/:commentId", verifyToken, deletCommentController)
router.get("/comments/:hotelId", fetchAllCommentController)
router.get("/list-comments", verifyToken, authRoles(["admin"]), fetchAllCommentsForAdminController)

export default router;