import mongoose, { Schema } from "mongoose";
import { BookingType } from "../shared/types";

const bookingSchema = new mongoose.Schema<BookingType>({
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    hotelId: { type: Schema.Types.ObjectId, ref: 'Hotel', required: true },
    adultBookingCount: { type: Number, required: true },
    childBookingCount: { type: Number, required: true },
    checkIn: { type: Date, required: true },
    checkOut: { type: Date, required: true },
    roomCountLevel: {
        level1: { type: Number, required: true },
        level2: { type: Number, required: true },
        level3: { type: Number, required: true },
    },
    note: { type: String, required: true },
    status: { type: String, enum: ["pending", "confirmed", "checkout"], required: true },
    bookingCode: { type: String, required: true },
    totalPrice: { type: Number, required: true }
});

const Booking = mongoose.model<BookingType>("Booking", bookingSchema);
export default Booking;