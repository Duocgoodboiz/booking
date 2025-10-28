import { useMutation, useQuery, useQueryClient } from "react-query";
import * as categoryApiClient from "@/api/category-api-client";
import { Link } from "react-router-dom";
import { useAppContext } from "@/contexts/AppContext";
import { useState } from "react";

export default function ListCategories() {
    const { showToast } = useAppContext();
    const queryClient = useQueryClient();
    const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
    const [selectedValue, setSelectedValue] = useState<string>("");
    const [currentPage, setCurrentPage] = useState(1);
    const categorisPerPage = 6; // Number of hotels per page

    const { data: categoryData } = useQuery(
        "fetchCategoriesForAdmin",
        categoryApiClient.fetchCategoriesForAdmin
    );
    const { mutate: updateCate } = useMutation(
        ({ id, name }: { id: string, name: string }) => categoryApiClient.editCategory(id, name), {
        onSuccess: () => {
            queryClient.invalidateQueries("fetchCategoriesForAdmin");
            showToast({ message: "Update Hotel Type Name Success!", type: "SUCCESS" });
            setSelectedCategoryId(null);
        },
        onError: (error: Error) => {
            showToast({ message: error.message, type: "ERROR" })
        }
    }
    )
    const { mutate: deleteCate, isLoading: isDeleting } = useMutation(categoryApiClient.deleteCategoryName, {
        onSuccess: async () => {
            showToast({ message: "Hotel deleted successfully!", type: "SUCCESS" });
            queryClient.invalidateQueries("fetchCategoriesForAdmin");
        },
        onError: (error: Error) => {
            showToast({ message: error.message, type: "ERROR" });
        }
    });
    const handleDelete = (event: React.MouseEvent<HTMLButtonElement, MouseEvent>, hotelId: string) => {
        event.preventDefault();
        const isConfirm = window.confirm("Are you sure you want to delete this category?");
        if (isConfirm) {
            deleteCate(hotelId);
        }
    };

    if (!categoryData) {
        return <>Loading...</>;
    }

    // Calculate total pages
    const totalPages = Math.ceil(categoryData.length / categorisPerPage);

    // Get the current hotels to display
    const indexOfLastHotel = currentPage * categorisPerPage;
    const indexOfFirstHotel = indexOfLastHotel - categorisPerPage;
    const currentHotels = categoryData.slice(indexOfFirstHotel, indexOfLastHotel);

    const handleChangeCategoryName = (id: string) => {
        updateCate({ id, name: selectedValue })
    }

    return (
        <div className="space-y-5">
            <span className="flex justify-between">
                <h1 className="text-3xl font-bold">List Hotels</h1>
                <div className="flex flex-row">
                    <Link to='/add-category'
                        className="flex bg-blue-600 text-white text-xl font-bold p-2
                         hover:bg-blue-500 rounded-lg mx-1"
                    >
                        Insert New Hotel Type
                    </Link>
                </div>

            </span>

            <div className="relative overflow-x-auto">
                <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                        <tr>
                            <th scope="col" className="px-6 py-3">
                                Hotel Type ID
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Hotel Type Name
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Features
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {currentHotels.map((category: {
                            _id: any,
                            name: any,
                        }) => (
                            <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
                                <td className="px-6 py-4">
                                    {category._id}
                                </td>
                                <td className="px-6 py-4">
                                    {selectedCategoryId === category._id ? (
                                        <>
                                            <input type="text" className="border-2 py-1 px-2 rounded"
                                                value={selectedValue}
                                                onChange={(event) => setSelectedValue(event.target.value)}
                                            />
                                        </>
                                    )
                                        :
                                        (
                                            <>
                                                {category.name}
                                            </>
                                        )
                                    }
                                </td>
                                <td className="flex flex-row px-6 py-4">
                                    <button className="w-16 h-10 p-1 bg-blue-600 text-white text-sm 
                                        font-bold hover:bg-blue-500 hover:text-gray-200 mx-1 rounded-lg"
                                        onClick={() => {
                                            if (selectedCategoryId === category._id) {
                                                handleChangeCategoryName(category._id)
                                            } else {
                                                setSelectedCategoryId(category._id)
                                                setSelectedValue(category.name)
                                            }
                                        }}
                                    >
                                        Update
                                    </button>
                                    <button className="w-16 h-10 p-1 bg-red-600 text-white text-sm font-bold hover:bg-red-500 hover:text-gray-200 mx-1 rounded-lg"
                                    onClick={(event) => handleDelete(event, category._id)}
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