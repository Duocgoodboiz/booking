import mongoose, { Schema } from "mongoose";
import { HotelType } from "../shared/types";

const hotelSchema = new mongoose.Schema<HotelType>({
    userId: { type: String, required: true },
    name: { type: String, required: true },
    city: { type: String, required: true },
    country: { type: String, required: true },
    description: { type: String, required: true },
    categoryId: { type: Schema.Types.ObjectId, ref: "Category", required: true },
    adultMax: { type: Number, required: true },
    childMax: { type: Number, required: true },
    facilities: [{ type: String, required: true }],
    pricePerNight: { type: Number, required: true },
    starRating: { type: Number, required: true, min: 1, max: 5 },
    imageUrls: [{ type: String, required: true }],
    roomCountLevel: {
        level1: { type: Number, required: true },
        level2: { type: Number, required: true },
        level3: { type: Number, required: true },
    },
    status: [
        {
            type: String,
            required: true,
            enum: ["avaliable", "out_of_room"],
            default: "avaliable"
        }],
    lastUpdated: { type: Date, required: true }
})
const Hotel = mongoose.model<HotelType>("Hotel", hotelSchema);
export default Hotel;