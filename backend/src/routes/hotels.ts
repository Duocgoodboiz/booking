import { body, param } from "express-validator";
import express from "express"
import verifyToken from "../middleware/auth";
import multer from "multer";
import {
    addHotelController, deleteHotelController,
    editHotelController, fetchAndSearchHotelsController, fetchHomeHotelController, fetchHotelByIdController, fetchHotelByIdForAdminController,
    fetchHotelForAdminController,
    fetchHotelForEmployeeController,
    searchHotelByNameController,
    updateRoomHotelController
} from "../controllers/hotelController";
import authRoles from "../middleware/authRoles";

const router = express.Router();

const storage = multer.memoryStorage();
const upload = multer({
    storage: storage,
    limits: {
        fileSize: 5 * 1024 * 1024, //5mb
    }
})

//api/hotel/... - admin
router.post("/add-hotel", verifyToken, authRoles(["admin"]),
    [
        body("name").notEmpty().withMessage("Name is required!"),
        body("city").notEmpty().withMessage("City is required!"),
        body("country").notEmpty().withMessage("Country is required!"),
        body("description").notEmpty().withMessage("Description is requried!"),
        body("categoryId").notEmpty().withMessage("CategoryId type is required!"),
        body("pricePerNight").notEmpty().isArray().withMessage("Price per night is required and must be a number!"),
        body("facilities").notEmpty().isArray().withMessage("Facilities are required!")
    ],
    upload.array("imageFiles", 6), addHotelController
)
router.get("/list-hotels", verifyToken, authRoles(["admin"]), fetchHotelForAdminController)
router.get("/hotel/:id", verifyToken, authRoles(["admin"]), fetchHotelByIdForAdminController);
router.put("/edit-hotel/:hotelId", verifyToken, authRoles(['admin']),
    upload.array("imageFiles", 6), editHotelController);
router.delete("/delete-hotel/:hotelId", verifyToken, authRoles(['admin']), deleteHotelController)

//api/hotels/.... -users
// router.get("/hotels", fetchAllHotelsController)
router.get("/hotels", fetchAndSearchHotelsController);
router.get("/hotels/:id", [
    param("id").notEmpty().withMessage("Hotel Id is required!")
], fetchHotelByIdController)
router.get("/home", fetchHomeHotelController)

router.get("/search/:hotelName", searchHotelByNameController)

router.get("/employee/list-hotels", fetchHotelForEmployeeController)

router.put('/update-room/:id', updateRoomHotelController);

export default router;