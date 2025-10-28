import { useMutation, useQuery, useQueryClient } from "react-query";
import * as commentApiClient from "@/api/comment-api-client";
import { useAppContext } from "@/contexts/AppContext";
import { useState } from "react";

export default function ListComments() {
    const { showToast } = useAppContext();
    const queryClient = useQueryClient();
    const [currentPage, setCurrentPage] = useState(1);
    const commentsPerPage = 6; // Number of hotels per page

    const { data: commentData } = useQuery(
        "fetchAllCommentsForAdmin",
        commentApiClient.fetchAllCommentsForAdmin
    );

    const { mutate, isLoading: isDeleting } = useMutation(commentApiClient.deleteComment, {
        onSuccess: async () => {
            showToast({ message: "Comment deleted successfully!", type: "SUCCESS" });
            queryClient.clear();
        },
        onError: (error: Error) => {
            showToast({ message: error.message, type: "ERROR" });
        }
    });

    const handleDelete = (event: React.MouseEvent<HTMLButtonElement, MouseEvent>, commmentId: string) => {
        event.preventDefault();
        const isConfirm = window.confirm("Are you sure you want to delete this comment?");
        if (isConfirm) {
            mutate(commmentId);
        }
    };

    if (!commentData) {
        return <>Loading...</>;
    }
    console.log(commentData);

    // Calculate total pages
    const totalPages = Math.ceil(commentData.length / commentsPerPage);

    // Get the current hotels to display
    const indexOfLastHotel = currentPage * commentsPerPage;
    const indexOfFirstHotel = indexOfLastHotel - commentsPerPage;
    const currentComments = commentData.slice(indexOfFirstHotel, indexOfLastHotel);

    return (
        <div className="space-y-5">
            <span className="flex justify-between">
                <h1 className="text-3xl font-bold">List Comments</h1>
            </span>

            <div className="relative overflow-x-auto">
                <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                        <tr>
                            <th scope="col" className="px-6 py-3">
                                Comment ID
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Customers
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Email
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Hotel Name
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Content
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {currentComments?.map((comment: {
                            _id: any;
                            userId: any;
                            hotelId: any;
                            content: any;
                        }) => (
                            <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
                                <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                                    {comment?._id}
                                </th>
                                <td className="px-6 py-4">
                                    {comment?.userId.firstName + " " + comment?.userId.lastName}
                                </td>
                                <td className="whitespace-nowrap break-words max-w-[100px] max-h-[100px] overflow-hidden text-ellipsis">
                                    {comment?.userId.email}
                                </td>
                                <td className="px-6 py-4">
                                    {comment?.hotelId.name}
                                </td>
                                <td className="px-6 py-4">
                                    {comment?.content}
                                </td>
                                <td className="flex flex-row px-6 py-4">
                                    <button className="w-16 h-10 p-1 bg-red-600 text-white text-sm font-bold hover:bg-red-500 hover:text-gray-200 mx-1 rounded-lg"
                                        onClick={(event) => handleDelete(event, comment?._id)}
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