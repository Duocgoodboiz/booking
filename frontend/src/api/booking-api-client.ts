
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "";

export const addBooking = async (bookFormData: any) => {
    const response = await fetch(`${API_BASE_URL}/api/booking/create-booking`, {
        method: "POST",
        credentials: "include",
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(bookFormData),
    });

    if (!response.ok) {
        throw new Error("Failed to add hotel!")
    }
    return response.json();
}
export const fetchHistory = async () => {
    const response = await fetch(`${API_BASE_URL}/api/booking/bookings`, {
        credentials: "include",
    })
    if (!response.ok) {
        throw new Error("Error fetching history!")
    }
    return response.json();
}
export const fetchAllBookingForAdmin = async () => {
    const response = await fetch(`${API_BASE_URL}/api/booking/list-bookings`, {
        credentials: "include",
    })
    if (!response.ok) {
        throw new Error("Error fetching history!")
    }
    return response.json();
}
export const updateStatusBookingForAdmin = async (bookingId: string, status: string) => {
    const response = await fetch(`${API_BASE_URL}/api/booking/update/${bookingId}`, {
        method: "PUT",
        credentials: "include",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ status })
    });
    if (!response.ok) {
        throw new Error("Failed to update booking status!")
    }
    return response.json();
}
export const deleteBookingForAdmin = async (bookingId: string) => {
    const response = await fetch(`${API_BASE_URL}/api/booking/delete/${bookingId}`, {
        method: "DELETE",
        credentials: "include"
    });
    if (!response.ok) {
        throw new Error("Error delete booking!")
    }
    return response.json();
}
export const checkInApi = async (bookingCode: string) => {
    const response = await fetch(`${API_BASE_URL}/api/booking/check-in/${bookingCode}`);
    if (!response.ok) {
        throw new Error("Failed to update booking status!")
    }
    return response.json();
}
export const searchBookingByBookingCodeForAdmin = async (bookingCode: string) => {
    const response = await fetch(`${API_BASE_URL}/api/booking/search/${bookingCode}`);

    if (!response.ok) {
        throw new Error("Error search users!");
    }
    return response.json();
}
export const monthEarn = async () => {
    const response = await fetch(`${API_BASE_URL}/api/booking/month-earnings`);
    if (!response.ok) {
        throw new Error("Failed to update booking status!")
    }
    return response.json();
}
export const weekEarn = async () => {
    const response = await fetch(`${API_BASE_URL}/api/booking/week-earnings`);
    if (!response.ok) {
        throw new Error("Failed to update booking status!")
    }
    return response.json();
}