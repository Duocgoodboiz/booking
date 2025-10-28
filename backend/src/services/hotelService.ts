import { HotelType } from "../shared/types";
import cloudinary from "cloudinary";
import Hotel from "../models/hotel";


export const addHotelService = async (newHotel: HotelType) => {
    try {
        const hotel = new Hotel(newHotel);
        await hotel.save();
        return (hotel)
    } catch (error) {
        console.log(error);
        return {
            message: "Error create hotel!"
        }
    }
}
export const fetchHotelForAdminService = async (userId: string) => {
    try {
        const hotel = await Hotel.find({ userId: userId })
            .populate("categoryId", "name");
        if (!hotel) {
            return "Empty hotel!"
        }
        return hotel;
    } catch (error) {
        console.log(error);
        return null;
    }
}
export const fetchHotelByIdForAdminService = async (id: string, userId: string) => {
    try {
        const hotel = await Hotel.findOne({
            _id: id,
            userId: userId
        })
        return hotel;
    } catch (error) {
        console.log(error);
        return null;
    }
}
export const editHotelService = async (hotelId: string, userId: string, updateHotel: HotelType) => {
    try {
        updateHotel.lastUpdated = new Date()

        const hotel = await Hotel.findOneAndUpdate({
            _id: hotelId,
            userId: userId
        },
            updateHotel,
            {
                new: true,
            }
        );
        if (!hotel) {
            return {
                message: "Hotel not found!"
            }
        }
        await hotel.save();
        return { hotel };
    } catch (error) {
        console.log(error);
        return null;
    }
}
export const deleteService = async (hotelId: string, userId: string) => {
    try {
        const hotel = await Hotel.findOneAndDelete({
            _id: hotelId,
            // userId: userId
        })

        if (!hotel) {
            return {
                message: "Hotel not found!"
            }
        }
        await hotel.save();
        // return hotel;
    } catch (error) {
        // console.log(error);
        return null;
    }
}
export const fetchAllHotelsService = async () => {
    try {
        const hotel = await Hotel.find({})
        if (!hotel) {
            return ({
                message: "Hotel not found!"
            })
        }
        return hotel;
    } catch (error) {
        console.log(error);
        return null;
    }
}
export const fetchHotelByIdService = async (id: string) => {
    try {
        let hotel = await Hotel.findById({
            _id: id
        }).populate("categoryId", "name");
        return hotel;
    } catch (error) {
        console.log(error);
        return null;
    }
}
export const fetchHomeHotelService = async () => {
    try {
        const hotels = await Hotel.find().sort("-lastUpdated");
        if (!hotels) {
            return {
                message: "Hotel not found!"
            }
        }
        return hotels;
    } catch (error) {
        console.log(error);
        return null;
    }
}
export const fetchHotelForEmployeeService = async () => {
    try {
        const hotel = await Hotel.find({})
            .populate("categoryId", "name");
        if (!hotel) {
            return "Empty hotel!"
        }
        return hotel;
    } catch (error) {
        console.log(error);
        return null;
    }
}

export const constructSearchQuery = (queryParams: any) => {
    let constructedQuery: any = {};
    if (queryParams.destination) {
        constructedQuery.$or = [
            { city: new RegExp(queryParams.destination, "i") },
            { country: new RegExp(queryParams.destination, "i") },
        ]
    }
    if (queryParams.adultCount) {
        constructedQuery.adultCount = {
            $gte: parseInt(queryParams.adultCount)
        };
    }
    if (queryParams.childCount) {
        constructedQuery.childCount = {
            $gte: parseInt(queryParams.childCount)
        }
    }
    if (queryParams.facilities) {
        constructedQuery.facilities = {
            $all: Array.isArray(queryParams.facilities)
                ? queryParams.facilities
                : [queryParams.facilities]
        }
    }
    if (queryParams.categoryId) {
        constructedQuery.categoryId = {
            $in: Array.isArray(queryParams.categoryId)
                ? queryParams.categoryId
                : [queryParams.categoryId]
        }
    }
    if (queryParams.stars) {
        const starRating = Array.isArray(queryParams.stars)
            ? queryParams.stars.map((star: string) => parseInt(star))
            : parseInt(queryParams.stars);

        constructedQuery.starRating = { $in: starRating };
    }
    if (queryParams.minPrice) {
        constructedQuery.pricePerNight = {
            ...constructedQuery.pricePerNight,
            $gte: parseInt(queryParams.minPrice),
        };
    }

    if (queryParams.maxPrice) {
        constructedQuery.pricePerNight = {
            ...constructedQuery.pricePerNight,
            $lte: parseInt(queryParams.maxPrice),
        };
    }
    return constructedQuery;
}

export async function uploadImages(imageFiles: Express.Multer.File[]) {
    const uploadPromises = imageFiles.map(async (image) => {
        const b64 = Buffer.from(image.buffer).toString("base64");
        let dataURI = "data:" + image.mimetype + ";base64," + b64;
        const res = await cloudinary.v2.uploader.upload(dataURI);
        return res.url;
    })
    //if success, add the urls to the new hotel
    const imageUrls = await Promise.all(uploadPromises);
    return imageUrls;
}

