import { check } from "express-validator";
import express from "express"
import { authRolesController, changeRoleUserController, fetchAllUserForAdminController, fetchCurrentUserController, loginController, logOutController, registerController, searchUserByNameForAdmin, validateToken } from "../controllers/userController";
import verifyToken from "../middleware/auth";
import authRoles from "../middleware/authRoles";

const router = express.Router();

//api/users/....
router.post("/register", [
    check("email", "Email is required").isEmail(),
    check("firstName", "First Name is required").isString(),
    check("lastName", "Last Name is required").isString(),
    check("password", "Password with 6 or more characters required").isLength({ min: 6 }),
    check("phoneNumber", "Phone Number is required").isString()
],
    registerController
);
router.post("/login", [
    check("email", "Email is required").isEmail(),
    check("password", "Password with 6 or more characters required").isLength({ min: 6 })
],
    loginController);
router.get("/validate-token", verifyToken, validateToken);
router.post("/logout", logOutController);

router.get("/admin", verifyToken, authRoles(["admin"]), authRolesController)
router.get("/users", verifyToken, fetchAllUserForAdminController)
router.put("/change-role/:id", verifyToken, authRoles(["admin"]), changeRoleUserController)
router.get("/search/:name", searchUserByNameForAdmin)

router.get("/me", verifyToken, fetchCurrentUserController)
export default router;