import { useQuery } from "react-query";
import * as userApiClient from "@/api/user-api-client";
import { useState } from "react";

export default function ListUsersEmployee() {
    const [searchValue, setSearchValue] = useState<string>("");
    const [currentPage, setCurrentPage] = useState(1);
    const usersPerPage = 10; // Number of hotels per page

    const { data: userData } = useQuery(
        "fetchAllUserForAdmin",
        userApiClient.fetchAllUserForAdmin
    );

    const { data: searchResults } = useQuery(
        ["searchUserByNameForAdmin", searchValue],  // Cache với key khác khi search
        () => userApiClient.searchUserByNameForAdmin(searchValue),
        {
            enabled: !!searchValue,  // Chỉ fetch khi có giá trị tìm kiếm
        }
    );

    if (!userData) {
        return <>Loading...</>;
    }
    console.log(userData);

    // Calculate total pages
    const totalPages = Math.ceil(userData.length / usersPerPage);

    // Get the current hotels to display
    const indexOfLastUser = currentPage * usersPerPage;
    const indexOfFirstUser = indexOfLastUser - usersPerPage;
    const currentUsers = userData.slice(indexOfFirstUser, indexOfLastUser);

    return (
        <div className="space-y-5">
            <div className="grid grid-cols-2 justify-between">
                <h1 className="text-3xl font-bold">List Users</h1>

                <div className="w-full">
                    <div className="flex items-center gap-4 mb-4">
                        <input
                            type="text"
                            className="border-2 px-4 py-2 rounded-md w-full"
                            placeholder="Enter User Name..."
                            value={searchValue}
                            onChange={(event) => setSearchValue(event.target.value)}
                        />
                    </div>
                </div>
            </div>


            <div className="relative overflow-x-auto">
                <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                        <tr>
                            <th scope="col" className="px-6 py-3">
                                User ID
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Email
                            </th>
                            <th scope="col" className="px-6 py-3">
                                First Name
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Last Name
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Phone Number
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {(searchResults || currentUsers).map((user: {
                            _id: any,
                            email: any,
                            firstName: any,
                            lastName: any,
                            phoneNumber: any,
                            role: any
                        }) => (
                            <>
                                {user.role === "users" && (
                                    <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
                                        <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                                            {user._id}
                                        </th>
                                        <td className="px-6 py-4">
                                            {user.email}
                                        </td>
                                        <td className="px-6 py-4">
                                            {user.firstName}
                                        </td>
                                        <td className="whitespace-nowrap break-words max-w-[100px] max-h-[100px] overflow-hidden text-ellipsis">
                                            {user.lastName}
                                        </td>
                                        <td className="">
                                            {user.phoneNumber}
                                        </td>
                                        <td className="hidden">
                                            {user.role}
                                        </td>
                                    </tr>
                                )}

                            </>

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