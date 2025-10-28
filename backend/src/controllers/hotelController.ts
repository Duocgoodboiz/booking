import { Request, Response } from "express";
import { HotelSearchResponse, HotelType } from "../shared/types";
import { addHotelService, constructSearchQuery, deleteService, editHotelService, fetchHomeHotelService, fetchHotelByIdForAdminService, fetchHotelByIdService, fetchHotelForAdminService, fetchHotelForEmployeeService, uploadImages } from "../services/hotelService";
import Hotel from "../models/hotel";
import { validationResult } from "express-validator";
import removeAccents from "remove-accents";


export const addHotelController = async (req: Request, res: Response) => {
    try {
        const imageFiles = req.files as Express.Multer.File[];
        const newHotel: HotelType = req.body;

        //1 upload to cloudinary
        const imageUrls = await uploadImages(imageFiles);
        newHotel.imageUrls = imageUrls;
        newHotel.lastUpdated = new Date();
        newHotel.userId = req.userId;

        //2.save the hotel in our data
        const hotel = await addHotelService(newHotel);
        res.status(201).send(hotel);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Error from server!" })
    }
}
export const fetchHotelForAdminController = async (req: Request, res: Response) => {
    try {
        const hotel = await fetchHotelForAdminService(req.userId);
        res.status(200).json(hotel);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Error from server!" })
    }
}
export const fetchHotelByIdForAdminController = async (req: Request, res: Response) => {
    try {
        const id = req.params.id.toString();
        const hotelData = await fetchHotelByIdForAdminService(id, req.userId)
        res.status(200).json(hotelData);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Error from server!" })
    }
}
export const editHotelController = async (req: Request, res: Response) => {
    try {
        const hotelId = req.params.hotelId.toString();
        const updateHotel = req.body;

        const files = req.files as Express.Multer.File[];
        const updateImageUrls = await uploadImages(files);
        updateHotel.imageUrls = [...updateImageUrls, ...updateHotel.imageUrls || []];
        const hotel = await editHotelService(hotelId, req.userId, updateHotel);
        res.status(201).json(hotel)
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Error from server!" })
    }
}
export const deleteHotelController = async (req: Request, res: Response) => {
    try {
        const hotelId = req.params.hotelId.toString();
        const hotel = await deleteService(hotelId, req.userId)
        res.status(201).json(hotel);
    } catch (error) {
        // console.log(error);
        res.status(500).json({ message: "Error from server!" })
    }
}
export const fetchAndSearchHotelsController = async (req: Request, res: Response) => {
    try {
        const query = constructSearchQuery(req.query);

        const pageSize = 6;
        const pageNumber = parseInt(
            req.query.page ? req.query.page.toString() : '1'
        );
        const skip = (pageNumber - 1) * pageSize;
        const hotels = await Hotel.find(query)
            .populate("categoryId", "name")
            .skip(skip)
            .limit(pageSize);

        const total = await Hotel.countDocuments(query);

        const response: HotelSearchResponse = {
            data: hotels,
            pagination: {
                total, //total values
                page: pageNumber, // index of page
                pages: Math.ceil(total / pageSize), //total pages
            }
        }
        res.status(200).json(response);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Error from server!" })
    }
}
export const fetchHotelByIdController = async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        res.status(400).json({ errors: errors.array() })
    }
    try {
        const id = req.params.id.toString();
        const hotel = await fetchHotelByIdService(id);
        res.status(200).json(hotel);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Error from server!" })
    }
}
export const fetchHomeHotelController = async (req: Request, res: Response) => {
    try {
        const hotels = await fetchHomeHotelService();
        res.status(200).json(hotels);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Error from server!" })
    }
}
export const searchHotelByNameController = async (req: Request, res: Response) => {
    const hotelName = req.params.hotelName;
    try {
        const hotels = await Hotel.find({
            $or: [
                { name: { $regex: new RegExp(removeAccents(hotelName), 'i') } },
            ]
        })
            .populate("categoryId", "name");
        if (!hotels) {
            res.status(404).json({ message: "Hotels not found!" })
        }
        res.status(200).json(hotels)
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Error from server!" })
    }
}
export const updateRoomHotelController = async (req: Request, res: Response) => {
    
    const hotelId = req.params.id;
    const { roomCountLevel } = req.body;
    try {
        const hotel = await Hotel.findByIdAndUpdate(
            hotelId,
            {
                roomCountLevel
            },
            {
                new: true
            }
        );
        if (!hotel) {
            res.status(404).json({ message: "Comment not found!" })
        } else {
            res.status(201).json(hotel)
        }

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Error from server!" })
    }
}
export const fetchHotelForEmployeeController = async (req: Request, res: Response) => {
    try {
        const hotel = await fetchHotelForEmployeeService();
        res.status(200).json(hotel);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Error from server!" })
    }
}
