import { body } from "express-validator";
import express from "express"
import verifyToken from "../middleware/auth";
import authRoles from "../middleware/authRoles";
import { checkIn, createBookingController, deleteBookingForAdmin, fetchAllBookingForAdmin, fetchAllHistoryBookingController, monthSales, searchBookingByBookingCodeForAdmin, updateBookingStatus, weeklySales } from "../controllers/bookingController";

const router = express.Router();

router.post('/create-booking', verifyToken, createBookingController)
router.get("/bookings", verifyToken, fetchAllHistoryBookingController)


router.get("/list-bookings", verifyToken, fetchAllBookingForAdmin)
router.put("/update/:bookingId", verifyToken, authRoles(["admin","employee"]), updateBookingStatus);
router.get("/check-in/:bookingCode", checkIn)
router.delete("/delete/:bookingId", verifyToken, authRoles(["admin"]), deleteBookingForAdmin)
router.get("/search/:bookingCode", searchBookingByBookingCodeForAdmin)
router.get("/month-earnings", monthSales)
router.get("/week-earnings", weeklySales)

export default router;