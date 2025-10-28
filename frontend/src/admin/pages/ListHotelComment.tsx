import {  useQuery } from "react-query";
import * as hotelApiClient from "@/api/hotel-api-client";
import { useState } from "react";
import ListComment from "../components/comment/ListComment";
import { HotelType } from "../../../../backend/src/shared/types";

export default function ListHotelComment() {
    const [currentPage, setCurrentPage] = useState(1);
    const [showComment, setShowComment] = useState<string | null>(null);
    const hotelsPerPage = 6;
    // const { data: userData } = useQuery(
    //     "fetchAllUserForAdmin",
    //     userApiClient.fetchAllUserForAdmin
    // );
    const { data: hotelData } = useQuery(
        "fetchHotelsForAdmin",
        hotelApiClient.fetchHotelsForAdmin
    );
    const totalPages = Math.ceil(hotelData?.length! / hotelsPerPage);
    const handleShowComment = (hotelId: string) => {
        if (showComment==null) {
            setShowComment(hotelId);
        } else {
            setShowComment(null);
        }
    }
    console.log(showComment);
    
    // Get the current hotels to display
    const indexOfLastHotel = currentPage * hotelsPerPage;
    const indexOfFirstHotel = indexOfLastHotel - hotelsPerPage;
    const currentHotels = hotelData?.slice(indexOfFirstHotel, indexOfLastHotel);
    // const { data: commentData } = useQuery(["fetchAllCommentsByHotel", hotelId],
    //     () => commentApiClient.fetchAllCommentsByHotel(hotelId as any), {
    //     enabled: !!hotelId,
    // }
    // );
   
    return (
        <>
            <div className="relative overflow-x-auto">
                <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                        <tr>
                            <th scope="col" className="px-6 py-3">
                                Image
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Hotel
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Address
                            </th>
                            <th scope="col" className="px-6 py-3">
                                
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {currentHotels?.map((hotel: HotelType
                        ) => (
                            <>
                                <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
                                    <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                                        <img src={hotel.imageUrls[0]} className="w-16 h-16" alt="" />
                                    </th>
                                    <td className="px-6 py-4">
                                        {hotel.name}
                                    </td>
                                    <td className="px-6 py-4">
                                        {hotel.city} - {hotel.country}
                                    </td>
                                    <td className="px-6 py-4">
                                        <button
                                        className="min-h-12 w-auto h-auto p-1 bg-blue-600 text-white text-sm font-bold hover:bg-blue-500 hover:text-gray-200 mx-1 rounded-lg" 
                                        onClick={()=>handleShowComment(hotel._id)}>View comment</button>
                                    </td>
                                
                                </tr>
                                {showComment==hotel._id?<ListComment hotel={hotel} />:""}
                                
                            </>
                        ))}

                    </tbody>
                    
                </table>
            </div>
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
        </>
    )
}