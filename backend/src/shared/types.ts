import mongoose from "mongoose";

export type UserType = {
    _id: string;
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    phoneNumber: string;
    role: [
        {
            role1: "admin",
            role2: "users",
            role3: "employee"
        }
    ];
}
export type CategoryType = {
    _id: string;
    name: string;
}
export type HotelType = {
    _id: string;
    userId: string;
    name: string;
    city: string;
    country: string;
    description: string;
    categoryId: mongoose.Schema.Types.ObjectId;
    adultMax: number;
    childMax: number;
    facilities: string[];
    pricePerNight: number;
    starRating: number;
    imageUrls: string[];
    roomCountLevel: {
        level1: number;
        level2: number;
        level3: number;
    }
    status: "avaliable" | "out_of_room";
    lastUpdated: Date;
}
export type HotelPaginationAdmin = {
    hotel: HotelType[];
    pagination: {
        total: number;
        page: number;
        pages: number;
    }
}
export type HotelSearchResponse = {
    data: HotelType[];
    pagination: {
        total: number;
        page: number;
        pages: number;
    }
}
export type SearchParams = {
    destination?: string;
    checkIn?: string;
    checkOut?: string;
    adultMax?: string;
    childMax?: string;
    page?: string;
    facilities: string[];
    categoryId?: string[];
    stars?: string[];
    maxPrice?: string;
}
export type BookingType = {
    _id: string;
    userId: mongoose.Schema.Types.ObjectId;
    hotelId: mongoose.Schema.Types.ObjectId;
    adultBookingCount: number;
    childBookingCount: number;
    checkIn: Date;
    checkOut: Date;
    roomCountLevel:
    {
        level1: number;
        level2: number;
        level3: number;
    };
    note: string;
    status: "pending" | "confirmed" | "checkout";
    bookingCode: string;
    totalPrice: number;
}
export type CommentType = {
    _id: string;
    userId: mongoose.Schema.Types.ObjectId;
    hotelId: mongoose.Schema.Types.ObjectId;
    content: string;
}

