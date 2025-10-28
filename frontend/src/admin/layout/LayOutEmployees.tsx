import React, { useState } from 'react';
import { checkInApi, updateStatusBookingForAdmin } from '@/api/booking-api-client'; // Adjust the path as necessary
import { updateRoom } from '@/api/hotel-api-client';

export default function LayOutEmployees() {
    const [bookingCode, setBookingCode] = useState('');
    const [searchStatus, setSearchStatus] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [bookingDetails, setBookingDetails] = useState<any>(null);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setBookingCode(e.target.value);
    };
    console.log(1);

    const handleSearch = async () => {
        if (!bookingCode) {
            setSearchStatus("Please enter a valid booking code.");
            return;
        }

        setLoading(true); // Start loading
        try {
            // Call the check-in API
            const result = await checkInApi(bookingCode);

            // Check if the result is null, which indicates the booking was not found
            if (result === null) {
                setSearchStatus("Booking not found");
                setBookingDetails(null);
                return;
            } else {
                setSearchStatus(`Search successful for Booking Code: ${bookingCode}`);
                console.log("Search result:", result);
                setBookingDetails(result); // Update the booking details state if available
            }
            // Assuming result contains booking details after a successful check-in
        } catch (error) {
            console.error("Error during check-in:", error);
            setSearchStatus("Failed to search booking. Please try again.");
        } finally {
            setLoading(false); // Stop loading
            setBookingCode(''); // Clear the input
        }
    };
    console.log(1);

    const handleCheckin = async () => {
        setLoading(true); // Start loading
        try {
            // Call the check-in API
            const bookingId = bookingDetails._id;
            const result = await updateStatusBookingForAdmin(bookingId, "confirmed");
            setBookingDetails(result);
        } catch (error) {
            console.error("Error during check-in:", error);
            setSearchStatus("Failed to update booking. Please try again.");
        } finally {
            setLoading(false); // Stop loading
            setBookingCode(''); // Clear the input
        }
    };
    const handleCheckout = async (string: string) => {
        setLoading(true); // Start loading

        try {
            // Call the check-in API


            const bookingId = bookingDetails._id;
            // Update booking status
            const result = await updateStatusBookingForAdmin(bookingId, string);
            // Update room count
            await updateRoomCountOnCheckout(bookingDetails.hotelId, bookingDetails);
            setBookingDetails(result);
        } catch (error) {
            console.error("Error during checkout:", error);
            setSearchStatus("Failed to update booking. Please try again.");
        } finally {
            setLoading(false); // Stop loading
            setBookingCode(''); // Clear the input
        }
    };
    // Function to update room count
    const updateRoomCountOnCheckout = async (hotelId: any, bookingDetails: any) => {
        try {
            // Prepare the updated room counts by adding back the booked rooms.


            const updatedRoomCountLevel = {
                level1: bookingDetails.hotelId.roomCountLevel.level1 + bookingDetails.roomCountLevel.level1,
                level2: bookingDetails.hotelId.roomCountLevel.level2 + bookingDetails.roomCountLevel.level2,
                level3: bookingDetails.hotelId.roomCountLevel.level3 + bookingDetails.roomCountLevel.level3,
            };
            console.log(`Updating room counts for hotel: ${hotelId}`, updatedRoomCountLevel);
            // Call the API to update the room counts.
            await updateRoom(hotelId._id, updatedRoomCountLevel);
        } catch (error) {
            console.error("Error updating room count:", error);
            throw new Error("Failed to update room count");
        }
    };


    return (
        <div className="container mx-auto p-8">
            <h2 className="text-2xl font-bold mb-6">Employee Check-In</h2>

            <div className="flex items-center gap-4 mb-4">
                <input
                    type="text"
                    className="border px-4 py-2 rounded-md w-1/2"
                    placeholder="Enter Booking Code"
                    value={bookingCode}
                    onChange={handleInputChange}
                    disabled={loading}
                />
                <button
                    onClick={handleSearch}
                    className={`bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                    disabled={loading}
                >
                    {loading ? 'Searching...' : 'Search'}
                </button>
            </div>

            {searchStatus && (
                <p className={`mt-4 text-lg ${searchStatus.includes('successful') ? 'text-green-600' : 'text-red-600'}`}>
                    {searchStatus}
                </p>
            )}
            {bookingDetails && (
                <div className="mt-6 p-4 border rounded-md shadow-md">
                    <h3 className="text-xl font-semibold mb-2">Booking Details:</h3>
                    <p><strong>Booking Code:</strong> {bookingDetails.bookingCode}</p>
                    <p><strong>Hotel Name:</strong> {bookingDetails.hotelId.name}</p>
                    <p><strong>Check-In Date:</strong> {new Date(bookingDetails.checkIn).toLocaleDateString()}</p>
                    <p><strong>Check-Out Date:</strong> {new Date(bookingDetails.checkOut).toLocaleDateString()}</p>
                    <p><strong>Adults:</strong> {bookingDetails.adultBookingCount}</p>
                    <p><strong>Children:</strong> {bookingDetails.childBookingCount}</p>
                    <p><strong>Status: {bookingDetails.status}</strong></p><span></span>

                    <button onClick={handleCheckin} disabled={bookingDetails.status === "confirmed" || bookingDetails.status === "checkout"}
                        className={`bg-blue-600 text-white px-6 py-2 rounded-md mr-2
                     hover:bg-blue-700 ${bookingDetails.status === "checkout" || bookingDetails.status === "confirmed" ? "bg-gray-600 hover:bg-gray-700" : ""}`}>
                        Checkin
                    </button>

                    <button
                        onClick={() => handleCheckout("checkout")} disabled={bookingDetails.status === "checkout"}
                        className={`bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 ml-2
                        rounded-md ${bookingDetails.status === "checkout" ? "bg-gray-600 hover:bg-gray-700" : ""}`}>
                        Checkout
                    </button>
                </div>
            )}
        </div>
    );
}
