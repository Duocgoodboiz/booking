import { useQuery } from "react-query";
import * as bookingApiClient from "@/api/booking-api-client";
import { useState } from "react";
import { BiHotel } from "react-icons/bi";

export default function History() {
    const [currentPage, setCurrentPage] = useState(1);
    const bookingsPerPage = 6; // Số lượng booking mỗi trang

    const { data: bookingData, isLoading, error } = useQuery(
        "fetchHistory",
        bookingApiClient.fetchHistory
    );

    if (isLoading) return <p>Loading...</p>;
    if (error) return <p>Error loading history.</p>;

    // Tính tổng số trang
    const totalPages = Math.ceil((bookingData?.length || 0) / bookingsPerPage);

    // Lấy dữ liệu các booking hiện tại để hiển thị
    const indexOfLastBooking = currentPage * bookingsPerPage;
    const indexOfFirstBooking = indexOfLastBooking - bookingsPerPage;
    const currentBookings = bookingData?.slice(indexOfFirstBooking, indexOfLastBooking);

    const getStatusLabel = (status: string) => {
        switch (status) {
            case "pending":
                return "unpaid";
            case "confirmed":
                return "paid";
            case "checkout":
                return "checkout";
            default:
                return status; // Để đảm bảo không có trạng thái nào bị bỏ qua
        }
    };

    return (
        <div className="container mx-auto p-5">
            <h2 className="text-3xl text-blue-600 cursor-pointer font-bold pb-6 text-center">
                Booking History
            </h2>
            <div className="flex items-center mb-6">
                <BiHotel className="h-10 w-10 inline mr-3 text-blue-600" />
                <p className="uppercase text-xl font-semibold">Recent Bookings</p>
            </div>

            {currentBookings?.map((item: any, index: any) => (
                <div key={index} className="grid grid-cols-1 md:grid-cols-[1fr_2fr] py-4 px-5 my-3 border rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300">
                    <img
                        src={item.hotelId?.imageUrls}
                        className="w-full md:w-60 h-40 md:h-72 object-cover rounded-lg"
                        alt="Hotel"
                    />
                    <div className="flex flex-col mt-4 md:mt-0 md:ml-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <label className="text-lg font-bold">
                                Email:
                                <input
                                    type="text"
                                    className="w-full mt-1 p-2 border rounded bg-gray-100 text-green-600"
                                    value={item.userId?.email || ""}
                                    readOnly
                                />
                            </label>
                            <label className="text-lg font-bold">
                                Name:
                                <input
                                    type="text"
                                    className="w-full mt-1 p-2 border rounded bg-gray-100 text-green-600"
                                    value={`${item.userId?.firstName || ""} ${item.userId?.lastName || ""}`}
                                    readOnly
                                />
                            </label>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                            <label className="text-lg font-bold">
                                Hotel:
                                <input
                                    type="text"
                                    className="w-full mt-1 p-2 border rounded bg-gray-100 text-green-600"
                                    value={item.hotelId?.name || ""}
                                    readOnly
                                />
                            </label>
                            <label className="text-lg font-bold">
                                Price:
                                <input
                                    type="text"
                                    className="w-full mt-1 p-2 border rounded bg-gray-100 text-green-600"
                                    value={`$${item.hotelId?.pricePerNight || 0}`}
                                    readOnly
                                />
                            </label>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                            <label className="text-lg font-bold">
                                Adults:
                                <input
                                    type="text"
                                    className="w-full mt-1 p-2 border rounded bg-gray-100 text-green-600"
                                    value={item.adultBookingCount || 0}
                                    readOnly
                                />
                            </label>
                            <label className="text-lg font-bold">
                                Children:
                                <input
                                    type="text"
                                    className="w-full mt-1 p-2 border rounded bg-gray-100 text-green-600"
                                    value={item.childBookingCount || 0}
                                    readOnly
                                />
                            </label>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                            <div>
                                <h3 className="text-xl font-bold text-blue-600">Room</h3>
                                <label className="text-lg font-semibold">
                                    Standard:
                                    <input
                                        type="text"
                                        className="w-full mt-1 p-2 border rounded bg-gray-100 text-green-600"
                                        value={item.roomCountLevel?.level1}
                                        readOnly
                                    />
                                </label>
                                <label className="text-lg font-semibold mt-2">
                                    Deluxe:
                                    <input
                                        type="text"
                                        className="w-full mt-1 p-2 border rounded bg-gray-100 text-green-600"
                                        value={item.roomCountLevel?.level2}
                                        readOnly
                                    />
                                </label>
                                <label className="text-lg font-semibold mt-2">
                                    Luxury:
                                    <input
                                        type="text"
                                        className="w-full mt-1 p-2 border rounded bg-gray-100 text-green-600"
                                        value={item.roomCountLevel?.level3}
                                        readOnly
                                    />
                                </label>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-blue-600">Date</h3>
                                <label className="text-lg font-semibold">
                                    Check-In:
                                    <input
                                        type="text"
                                        className="w-full mt-1 p-2 border rounded bg-gray-100 text-green-600"
                                        value={new Date(item.checkIn).toLocaleDateString('en-CA')}
                                        readOnly
                                    />
                                </label>
                                <label className="text-lg font-semibold mt-2">
                                    Check-Out:
                                    <input
                                        type="text"
                                        className="w-full mt-1 p-2 border rounded bg-gray-100 text-green-600"
                                        value={new Date(item.checkOut).toLocaleDateString('en-CA')}
                                        readOnly
                                    />
                                </label>
                                <label className="text-lg font-semibold mt-2">
                                    Status:
                                    <input
                                        type="text"
                                        className="w-full mt-1 p-2 border rounded bg-gray-100 text-green-600 uppercase"
                                        value={getStatusLabel(item.status)}
                                        readOnly
                                    />
                                </label>
                            </div>
                        </div>

                        <label className="text-lg font-semibold mt-4">
                            Booking Code:
                            <input
                                type="text"
                                className="w-full mt-1 p-2 border rounded bg-gray-100 text-green-600"
                                value={item.bookingCode || ""}
                                readOnly
                            />
                        </label>
                    </div>
                </div>
            ))}

            {/* Điều khiển phân trang */}
            <div className="flex justify-center mt-6">
                <button
                    onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                    className="bg-gray-300 p-2 rounded-lg mr-2 hover:bg-gray-400 disabled:opacity-50">
                    Previous
                </button>
                <span className="text-lg font-semibold mx-2">
                    Page {currentPage} of {totalPages}
                </span>
                <button
                    onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                    disabled={currentPage === totalPages}
                    className="bg-gray-300 p-2 rounded-lg ml-2 hover:bg-gray-400 disabled:opacity-50">
                    Next
                </button>
            </div>
        </div>
    );
}
