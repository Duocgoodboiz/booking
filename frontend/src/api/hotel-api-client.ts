import { HotelSearchResponse, HotelType, SearchParams } from "../../../backend/src/shared/types";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "";

export const addHotel = async (hotelFormData: FormData) => {
    const response = await fetch(`${API_BASE_URL}/api/hotels/add-hotel`, {
        method: "POST",
        credentials: "include",
        body: hotelFormData,
    });

    if (!response.ok) {
        throw new Error("Failed to add hotel!")
    }
    return response.json();
}
export const fetchHotelsForAdmin = async (): Promise<HotelType[]> => {
    const response = await fetch(`${API_BASE_URL}/api/hotels/list-hotels`, {
        credentials: "include",
    });
    if (!response.ok) {
        throw new Error("Error fetching hotels!")
    }
    return response.json();
}
export const fetchHotelByIdForAdmin = async (hotelId: string) => {
    const response = await fetch(`${API_BASE_URL}/api/hotels/hotel/${hotelId}`, {
        credentials: "include"
    });
    if (!response.ok) {
        throw new Error("Error fetching hotel!")
    }
    return response.json();
}
export const editHotel = async (hotelFormData: FormData) => {
    const response = await fetch(`${API_BASE_URL}/api/hotels/edit-hotel/${hotelFormData.get("hotelId")}`, {
        method: "PUT",
        body: hotelFormData,
        credentials: "include"
    });
    if (!response.ok) {
        throw new Error("Failed to update hotel!")
    }
    return response.json();
}
export const deleteHotel = async (hotelId: string) => {
    const response = await fetch(`${API_BASE_URL}/api/hotels/delete-hotel/${hotelId}`, {
        method: "DELETE",
        credentials: "include"
    });
    if (!response.ok) {
        throw new Error("Failed delete hotel!")
    }
    return response.json();
}
export const fetchAllAndSearchHotels = async (searchParams: SearchParams): Promise<HotelSearchResponse> => {
    const queryParams = new URLSearchParams();
    queryParams.append("destination", searchParams.destination || "");
    queryParams.append("checkIn", searchParams.checkIn || "");
    queryParams.append("checkOut", searchParams.checkOut || "");
    queryParams.append("adultMax", searchParams.adultMax || "");
    queryParams.append("childMax", searchParams.childMax || "");
    queryParams.append("page", searchParams.page || "");

    queryParams.append("maxPrice", searchParams.maxPrice || "");

    searchParams.facilities.forEach(
        (facility) => queryParams.append("facilities", facility)
    );

    searchParams.categoryId?.forEach((type) => queryParams.append("categoryId", type));
    searchParams.stars?.forEach((star) => queryParams.append("stars", star));

    const response = await fetch(`${API_BASE_URL}/api/hotels/hotels?${queryParams}`);
    if (!response.ok) {
        throw new Error("Error fetching hotels!")
    }
    return response.json();
}
export const fetchHotelById = async (hotelId: string): Promise<HotelType> => {
    const response = await fetch(`${API_BASE_URL}/api/hotels/hotels/${hotelId}`);
    if (!response.ok) {
        throw new Error("Error fetching hotel!")
    }
    return response.json();
}
export const fetchHotelByHomePage = async (): Promise<HotelType[]> => {
    const response = await fetch(`${API_BASE_URL}/api/hotels/home`);
    if (!response.ok) {
        throw new Error("Error fetching hotels!")
    }
    return response.json();
}
export const searchHotelsByName = async (hotelName: string) => {
    const response = await fetch(`${API_BASE_URL}/api/hotels/search/${hotelName}`);

    if (!response.ok) {
        throw new Error("Error search hotels!")
    }
    return response.json();
}
export const fetchHotelsForEmployee= async (): Promise<HotelType[]> => {
    const response = await fetch(`${API_BASE_URL}/api/hotels/employee/list-hotels`, {
        credentials: "include",
    });
    if (!response.ok) {
        throw new Error("Error fetching hotels!")
    }
    return response.json();
}
export const updateRoom = async (hotelId: string, roomCountLevel: any) => {
    const response = await fetch(`${API_BASE_URL}/api/hotels/update-room/${hotelId}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ roomCountLevel }),
    });

    if (!response.ok) {
        throw new Error("Error updating room count!");
    }
    return response.json();
};
