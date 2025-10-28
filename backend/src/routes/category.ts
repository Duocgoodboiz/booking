import { body, param } from "express-validator";
import express from "express"
import verifyToken from "../middleware/auth";
import authRoles from "../middleware/authRoles";
import { addCategory, deleteCatgory, editCategory, fetAllCategoryForAdmin } from "../controllers/categoryController";

const router = express.Router();

//api/category/... - admin
router.post("/add-category",
    [body("name").notEmpty().withMessage("Name is required!"),],
    verifyToken, authRoles(["admin"]), addCategory
)
router.put("/edit-category/:id", verifyToken, authRoles(["admin"]), editCategory)
router.delete("/delete-category/:id", verifyToken, authRoles(["admin"]), deleteCatgory)
router.get("/categories", verifyToken, authRoles(["admin"]), fetAllCategoryForAdmin);

router.get("/all-categories", fetAllCategoryForAdmin);

export default router;