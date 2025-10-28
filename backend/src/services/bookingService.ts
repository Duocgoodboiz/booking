import Booking from "../models/booking";
import { BookingType } from "../shared/types";

export const createBookingService = async (newBooking: BookingType) => {
    try {
        const booking = new Booking(newBooking);
        await booking.save();
        return (booking)
    } catch (error) {
        console.log(error);
        return {
            message: "Error create booking!"
        }
    }
}
