import { useAppContext } from "@/contexts/AppContext"
import { useMutation, useQuery, useQueryClient } from "react-query";
import * as bookingApiClient from "@/api/booking-api-client";
import { ReactNode, useState } from "react";

export default function ListBookings() {
    const { showToast } = useAppContext();
    const [currentPage, setCurrentPage] = useState<number>(1);
    const [selectedBookingId, setSelectedBookingId] = useState<string | null>(null);
    const [selectedValue, setSelectedValue] = useState<string>("");
    const [searchValue, setSearchValue] = useState<string>("");
    const queryClient = useQueryClient();


    const bookingPerPage = 6;

    const { data: bookingData } = useQuery(
        "fetchAllBookingForAdmin", bookingApiClient.fetchAllBookingForAdmin
    );

    const { mutate: updateBooking } = useMutation(
        ({ bookingId, status }: { bookingId: string, status: string }) => bookingApiClient.updateStatusBookingForAdmin(bookingId, status),
        {
            onSuccess: () => {
                queryClient.invalidateQueries("fetchAllBookingForAdmin");
                showToast({ message: "Booking status updated successful!", type: "SUCCESS" })
                setSelectedBookingId(null)
            },
            onError: (error: Error) => {
                showToast({ message: error.message, type: "ERROR" })
            }
        }
    )
    const { mutate: deleteBooking, isLoading: isLoadingDelete } = useMutation(
        bookingApiClient.deleteBookingForAdmin,
        {
            onSuccess: () => {
                showToast({ message: "Deleted successful!", type: "SUCCESS" });
                queryClient.clear();
            },
            onError: (error: Error) => {
                showToast({ message: error.message, type: "ERROR" })
            }
        }
    )
    const { data: searchResults } = useQuery(
        ["searchBookingByBookingCodeForAdmin", searchValue],  // Cache với key khác khi search
        () => bookingApiClient.searchBookingByBookingCodeForAdmin(searchValue),
        {
            enabled: !!searchValue,  // Chỉ fetch khi có giá trị tìm kiếm
        }
    );
    if (!bookingData) {
        return <>Loading...</>
    }

    const totalPage = Math.ceil(bookingData.length / bookingPerPage);
    const indexOfLastBooking = currentPage * bookingPerPage;
    const indexOfFirstBooking = indexOfLastBooking - bookingPerPage;
    const currentBooking = bookingData.slice(indexOfFirstBooking, indexOfLastBooking);

    const handleUpdateClick = (bookingId: string) => {
        updateBooking({ bookingId, status: selectedValue })
    }
    const handleDeleteClick = (event: React.MouseEvent<HTMLButtonElement, MouseEvent>, bookingId: string) => {
        event.preventDefault();
        const isConfirm = window.confirm("Are you sure you want to delete this hotel?");
        if (isConfirm) {
            deleteBooking(bookingId);
        }
    }
    return (
        <>
            <div className="space-y-5">
                <span className="grid grid-cols-2 justify-between">
                    <h1 className="text-3xl font-bold">List Bookings</h1>
                    <div className="w-ful">
                        <div className="flex items-center gap-4 mb-4">
                            <input
                                type="text"
                                className="border-2 px-4 py-2 rounded-md w-full"
                                placeholder="Enter Booking Code..."
                                value={searchValue}
                                onChange={(event) => setSearchValue(event.target.value)}
                            />
                        </div>
                    </div>
                </span>

                <div className="relative overflow-x-auto">
                    <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                        <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                            <tr>
                                <th scope="col" className="px-6 py-3">
                                    Customer Name
                                </th>
                                <th scope="col" className="px-6 py-3">
                                    Email
                                </th>
                                <th scope="col" className="px-6 py-3">
                                    Hotel Image
                                </th>
                                <th scope="col" className="px-6 py-3">
                                    Hotel name
                                </th>
                                <th scope="col" className="px-6 py-3">
                                    Price per night
                                </th>
                                <th scope="col" className="px-6 py-3">
                                    Guests
                                </th>
                                <th scope="col" className="px-6 py-3">
                                    Payment Status
                                </th>
                                <th scope="col" className="px-6 py-3">
                                    Booking Code
                                </th>
                                <th scope="col" className="px-6 py-3">
                                    Total price
                                </th>
                                <th scope="col" className="px-6 py-3">
                                    Features
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {(searchResults || currentBooking).map((booking:
                                {
                                    _id: string;
                                    bookingCode: ReactNode;
                                    status: string;
                                    adultBookingCount: string;
                                    childBookingCount: string;
                                    hotelId: any;
                                    userId: any;
                                    totalPrice: number;
                                }) => (
                                <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
                                    <td hidden>{booking._id}</td>
                                    <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                                        {booking.userId.firstName + " " + booking.userId.lastName}
                                    </th>
                                    <td className="px-6 py-4">
                                        {booking.userId.email}
                                    </td>
                                    <td className="px-6 py-4">
                                        <img src={booking.hotelId.imageUrls} className="w-16 h-14" alt="" />
                                    </td>
                                    <td className="px-6 py-4">
                                        {booking.hotelId.name}
                                    </td>
                                    <td className="px-6 py-4">
                                        ${booking.hotelId.pricePerNight}
                                    </td>
                                    <td className="px-6 py-4">
                                        {booking.adultBookingCount + " adults and " + booking.childBookingCount + " childrens"}
                                    </td>
                                    <td className="px-6 py-4 flex flex-row">
                                        {selectedBookingId === booking._id ? (
                                            <div className="w-10 h-5 rounded-md">
                                                <select
                                                    value={selectedValue}
                                                    onChange={(event) => setSelectedValue(event.target.value)}
                                                    className="border-2 border-gray-600 rounded-md"
                                                >
                                                    <option value="pending">Unpaid</option>
                                                    <option value="confirmed">Paid</option>
                                                    {/* <option value="checkout">Check-Out</option> */}
                                                </select>
                                            </div>
                                        ) : (
                                            <>
                                                {booking.status == 'pending' ? 'Unpaid' : 'Paid'}
                                            </>
                                        )}

                                    </td>
                                    <td className="px-6 py-4">
                                        {booking.bookingCode}
                                    </td>
                                    <td className="px-6 py-4">
                                        {booking.totalPrice}
                                    </td>
                                    <td className="flex flex-row px-6 py-4">
                                        {/* </Link> */}
                                        <button
                                            className="w-16 h-10 p-1 bg-blue-600 text-white text-sm font-bold
                                             hover:bg-blue-500 hover:text-gray-200 mx-1 rounded-lg"
                                            onClick={() => {
                                                // setSelectedBookingId(selectedBookingId === booking._id ? null : booking._id)
                                                if (selectedBookingId === booking._id) {
                                                    handleUpdateClick(booking._id) //update
                                                } else {
                                                    setSelectedBookingId(booking._id) //set edit
                                                    setSelectedValue(booking.status)
                                                }
                                            }
                                            }
                                        >
                                            {selectedBookingId === booking._id ? "Save" : "Edit"}
                                        </button>
                                        <button className="w-16 h-10 p-1 bg-red-600 text-white text-sm font-bold hover:bg-red-500 hover:text-gray-200 mx-1 rounded-lg"
                                            onClick={(event) => handleDeleteClick(event, booking._id)}
                                            disabled={isLoadingDelete}
                                        >
                                            {isLoadingDelete ? "Deleting..." : "Delete"}
                                        </button>
                                    </td>
                                </tr>
                            ))}

                        </tbody>
                    </table>
                </div>

                {/* Pagination Controls */}
                <div className="flex justify-center mt-4">
                    <div className="m-4">
                        <button
                            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                            disabled={currentPage === 1}
                            className="bg-gray-300 p-2 rounded disabled:opacity-50">
                            Previous
                        </button>
                        <span className="mx-2">Page {currentPage} of {totalPage}</span>
                        <button
                            onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPage))}
                            disabled={currentPage === totalPage}
                            className="bg-gray-300 p-2 rounded disabled:opacity-50">
                            Next
                        </button>
                    </div>
                </div>
            </div>
        </>
    )
}