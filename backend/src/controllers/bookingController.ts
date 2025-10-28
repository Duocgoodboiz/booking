import { Request, Response } from "express";
import User from "../models/users";
import Hotel from "../models/hotel";
import { generateCode, generateQRCode, sendBookingMail } from "../utils/bookingUtils";
import Booking from "../models/booking";

export const createBookingController = async (req: Request, res: Response) => {
    try {
        const userId = req.userId.toString();
        const { hotelId, adultBookingCount, childBookingCount, checkIn, checkOut, roomCountLevel, note, totalPrice } = req.body;
        const user = await User.findById(userId);
        if (!user || !user.email) {
            res.status(404).json({ message: "User Not Found" });
        }
        const hotel = await Hotel.findById(hotelId);
        if (!hotel) {
            res.status(404).json({ message: "Hotel Not Found" });
        } else if (
            hotel.roomCountLevel.level1 < roomCountLevel.level1 ||
            hotel.roomCountLevel.level2 < roomCountLevel.level2 ||
            hotel.roomCountLevel.level3 < roomCountLevel.level3
        ) {
            res.status(400).json({ message: "Not enough rooms available" });
        } else {
            //
            let bookingCode: string;
            let isUnique = false;
            do {
                bookingCode = generateCode();
                const isExistBooking = await Booking.findOne({ bookingCode: bookingCode })
                if (!isExistBooking) {
                    isUnique = true;
                }
            } while (!isUnique);

            //qr
            const qrCodeDataUrl = await generateQRCode(bookingCode);
            await sendBookingMail(user!.email, bookingCode, qrCodeDataUrl);

            const newBooking = new Booking({
                userId,
                hotelId,
                status: 'pending',
                bookingCode: bookingCode,
                adultBookingCount,
                childBookingCount,
                checkIn,
                checkOut,
                roomCountLevel,
                note,
                qrCodeDataUrl: qrCodeDataUrl,
                totalPrice: totalPrice
            });
            const savedBooking = await newBooking.save();

            if (hotel) {
                // Trừ số lượng phòng trong hotel
                hotel.roomCountLevel.level1 -= roomCountLevel.level1;
                hotel.roomCountLevel.level2 -= roomCountLevel.level2;
                hotel.roomCountLevel.level3 -= roomCountLevel.level3;

                if (
                    hotel.roomCountLevel.level1 === 0 &&
                    hotel.roomCountLevel.level2 === 0 &&
                    hotel.roomCountLevel.level3 === 0
                ) {
                    hotel.status = "out_of_room";
                }
                await hotel.save();
            }

            res.status(201).json(savedBooking)
        }


    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Error from server!" })
    }
}
export const fetchAllHistoryBookingController = async (req: Request, res: Response) => {
    const userId = req.userId;
    try {
        const booking = await Booking.find({
            userId: userId
        }).select("-_id")
            .populate({
                path: "userId",
                select: "email firstName lastName"
            })
            .populate({
                path: "hotelId",
                select: "name pricePerNight imageUrls"
            })
        const updateBookings = booking.map((book) => {
            const hotel = book.hotelId as any;
            if (hotel && hotel.imageUrls && hotel.imageUrls.length > 0) {
                hotel.imageUrls = hotel.imageUrls[0]
            }
            return book;
        })
        res.status(200).json(updateBookings)
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Error from server!" })
    }
}
export const fetchAllBookingForAdmin = async (req: Request, res: Response) => {
    try {
        const booking = await Booking.find({})
            .populate({
                path: "userId",
                select: "email firstName lastName"
            })
            .populate({
                path: "hotelId",
                select: "name pricePerNight imageUrls"
            })
        const updateBookings = booking.map((book) => {
            const hotel = book.hotelId as any;
            if (hotel && hotel.imageUrls && hotel.imageUrls.length > 0) {
                hotel.imageUrls = hotel.imageUrls[0]
            }
            return book;
        })
        res.status(200).json(updateBookings)
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Error from server!" })
    }
}
export const updateBookingStatus = async (req: Request, res: Response) => {
    const bookingId = req.params.bookingId;
    const { status } = req.body;
    try {
        const booking = await Booking.findByIdAndUpdate(
            bookingId,
            {
                status
            },
            { new: true }
        ).populate({
            path: "userId",
            select: "email firstName lastName"
        })
            .populate({
                path: "hotelId",
                select: "name pricePerNight imageUrls roomCountLevel"
            });;
        if (!booking) {
            res.status(404).json({ message: "Booking not found" });
        }
        res.status(201).json(booking);

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Error from server!" })
    }
}
export const deleteBookingForAdmin = async (req: Request, res: Response) => {
    const bookingId = req.params.bookingId;
    try {
        const booking = await Booking.findByIdAndDelete(bookingId);
        if (!booking) {
            res.status(401).json({ message: "Error delete booking!" })
        }
        res.status(200).json(booking)
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Error from server!" })
    }
}
export const checkIn = async (req: Request, res: Response) => {
    const bookingCode = req.params.bookingCode
    try {
        const booking = await Booking.findOne({ bookingCode: bookingCode })
            .populate({
                path: "userId",
                select: "email firstName lastName"
            })
            .populate({
                path: "hotelId",
                select: "name pricePerNight imageUrls roomCountLevel"
            });
        res.status(200).json(booking)
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Error from server!" })
    }
}
export const searchBookingByBookingCodeForAdmin = async (req: Request, res: Response) => {
    const { bookingCode } = req.params;
    try {
        const bookings = await Booking.find({
            bookingCode: { $regex: new RegExp(bookingCode, 'i') }
        }).populate({
            path: "userId",
            select: "email firstName lastName"
        }).populate({
            path: "hotelId",
            select: "name pricePerNight imageUrls"
        })
        if (!bookings) {
            res.status(404).json({ message: "Booking not found!" })
        }
        res.status(200).json(bookings);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Error from server!" })
    }
}
export const monthSales = async (req: Request, res: Response) => {
    try {
        const monthlySales = await Booking.aggregate([
            {
                $project: {
                    month: { $month: "$checkIn" },  // Extract month (1-12)
                    year: { $year: "$checkIn" },    // Extract year
                    totalPrice: 1,                  // Include totalPrice in projection
                },
            },
            {
                $group: {
                    _id: { year: "$year", month: "$month" }, // Group by year and month
                    totalSales: { $sum: "$totalPrice" },     // Sum totalPrice for each group
                },
            },
            { $sort: { "_id.year": 1, "_id.month": 1 } } // Sort by year and month
        ]);

        res.status(200).json(monthlySales); // Send the result as JSON
    } catch (error) {
        res.status(500).json({ error: 'Internal Server Error' });
    }
}
export const weeklySales = async (req: Request, res: Response) => {
    try {
        const weeklySales = await Booking.aggregate([
            {
                $project: {
                    dayOfWeek: { $dayOfWeek: "$checkIn" }, // Extract day of the week (1=Sunday, 2=Monday, ..., 7=Saturday)
                    totalPrice: 1,                        // Include totalPrice in projection
                },
            },
            {
                $group: {
                    _id: "$dayOfWeek",                   // Group by day of the week
                    totalSales: { $sum: "$totalPrice" }, // Sum totalPrice for each day
                },
            },
            {
                $sort: { _id: 1 } // Sort by day of the week (1 to 7)
            }
        ]);

        // Prepare the response format
        const formattedSales = weeklySales.map(sale => ({
            day: sale._id, // This will be a number from 1 (Sunday) to 7 (Saturday)
            totalSales: sale.totalSales
        }));

        res.status(200).json(formattedSales); // Send the result as JSON
    } catch (error) {
        res.status(500).json({ error: 'Internal Server Error' });
    }
};
