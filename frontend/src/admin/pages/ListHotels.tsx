import { useMutation, useQuery, useQueryClient } from "react-query";
import * as hotelApiClient from "@/api/hotel-api-client";
import { Link } from "react-router-dom";
import { useAppContext } from "@/contexts/AppContext";
import { useState } from "react";

export default function ListHotels() {
    const { showToast } = useAppContext();
    const queryClient = useQueryClient();
    const [currentPage, setCurrentPage] = useState(1);
    const [searchValue, setSearchValue] = useState<string>("");

    const hotelsPerPage = 6; // Number of hotels per page

    const { data: hotelData } = useQuery(
        "fetchHotelsForAdmin",
        hotelApiClient.fetchHotelsForAdmin
    );

    const { mutate, isLoading: isDeleting } = useMutation(hotelApiClient.deleteHotel, {
        onSuccess: async () => {
            showToast({ message: "Hotel deleted successfully!", type: "SUCCESS" });
            queryClient.invalidateQueries("fetchHotelsForAdmin");
        },
        onError: (error: Error) => {
            showToast({ message: error.message, type: "ERROR" });
        }
    });

    const handleDelete = (event: React.MouseEvent<HTMLButtonElement, MouseEvent>, hotelId: string) => {
        event.preventDefault();
        const isConfirm = window.confirm("Are you sure you want to delete this hotel?");
        if (isConfirm) {
            mutate(hotelId);
        }
    };

    const { data: searchResults } = useQuery(
        ["searchHotelsByName", searchValue],  // Cache với key khác khi search
        () => hotelApiClient.searchHotelsByName(searchValue),
        {
            enabled: !!searchValue,  // Chỉ fetch khi có giá trị tìm kiếm
        }
    );

    if (!hotelData) {
        return <>Loading...</>;
    }

    // Calculate total pages
    const totalPages = Math.ceil(hotelData.length / hotelsPerPage);

    // Get the current hotels to display
    const indexOfLastHotel = currentPage * hotelsPerPage;
    const indexOfFirstHotel = indexOfLastHotel - hotelsPerPage;
    const currentHotels = hotelData.slice(indexOfFirstHotel, indexOfLastHotel);

    return (
        <div className="space-y-5">
            <span className="flex justify-between">
                <h1 className="text-3xl font-bold">List Hotels</h1>
                <div className="flex flex-row">
                    <Link to='/list-categories'
                        className="flex bg-blue-600 text-white text-xl font-bold p-2
                         hover:bg-blue-500 rounded-lg mx-1"
                    >
                        List Hotels Type
                    </Link>
                    <Link to='/add-hotel'
                        className="flex bg-blue-600 text-white text-xl font-bold p-2
                         hover:bg-blue-500 rounded-lg mx-1"
                    >
                        Insert New Hotel
                    </Link>
                </div>

            </span>
            {/* Search */}
            <div className="w-full">
                <div className="flex items-center gap-4 mb-4">
                    <input
                        type="text"
                        className="border-2 px-4 py-2 rounded-md w-full"
                        placeholder="Enter Hotel Name..."
                    value={searchValue}
                    onChange={(event) => setSearchValue(event.target.value)}
                    />
                </div>
            </div>
            {/* Search */}

            <div className="relative overflow-x-auto">
                <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                        <tr>
                            <th scope="col" className="px-6 py-3">
                                Hotel Image
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Hotel name
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Description
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Destination
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Type
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Guests
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Star Rating
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Price Per Night
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Standard
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Deluxe
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Luxury
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Status
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Features
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {(searchResults || currentHotels).map((hotel: {
                            _id: any,
                            imageUrls: any,
                            name: any,
                            description: any,
                            city: any,
                            country: any,
                            categoryId: any,
                            adultMax: any,
                            childMax: any,
                            starRating: any,
                            pricePerNight: any,
                            roomCountLevel: any,
                            status: any,
                        }) => (
                            <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
                                <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                                    <img src={hotel.imageUrls[0]} className="w-16 h-16" alt="" />
                                </th>
                                <td className="px-6 py-4">
                                    {hotel.name}
                                </td>
                                <td className="whitespace-nowrap break-words max-w-[100px] max-h-[100px] overflow-hidden text-ellipsis">
                                    {hotel.description}
                                </td>
                                <td className="px-6 py-4">
                                    {hotel.city} - {hotel.country}
                                </td>
                                <td className="px-6 py-4">
                                    {hotel.categoryId?.name}
                                </td>
                                <td className="px-6 py-4">
                                    {hotel.adultMax} adults - {hotel.childMax} childrens
                                </td>
                                <td className="px-6 py-4">
                                    {hotel.starRating}
                                </td>
                                <td className="px-6 py-4">
                                    ${hotel.pricePerNight}
                                </td>
                                <td className="px-6 py-4">
                                    {hotel.roomCountLevel.level1}
                                </td>
                                <td className="px-6 py-4">
                                    {hotel.roomCountLevel.level2}
                                </td>
                                <td className="px-6 py-4">
                                    {hotel.roomCountLevel.level3}
                                </td>
                                <td className="px-6 py-4">
                                    {hotel.status}
                                </td>
                                <td className="flex flex-row px-6 py-4">
                                    <Link
                                        to={`/edit-hotel/${hotel._id}`}
                                    >
                                        <button className="w-16 h-10 p-1 bg-blue-600 text-white text-sm font-bold hover:bg-blue-500 hover:text-gray-200 mx-1 rounded-lg">
                                            Update
                                        </button>
                                    </Link>
                                    <button className="w-16 h-10 p-1 bg-red-600 text-white text-sm font-bold hover:bg-red-500 hover:text-gray-200 mx-1 rounded-lg"
                                        onClick={(event) => handleDelete(event, hotel._id)}
                                        disabled={isDeleting}
                                    >
                                        {isDeleting ? "Deleting..." : "Delete"}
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
                    <span className="mx-2">Page {currentPage} of {totalPages}</span>
                    <button
                        onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                        disabled={currentPage === totalPages}
                        className="bg-gray-300 p-2 rounded disabled:opacity-50">
                        Next
                    </button>
                </div>
            </div>
        </div>
    );
}