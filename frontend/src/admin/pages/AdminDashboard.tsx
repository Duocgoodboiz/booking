import { Link } from "react-router-dom";
import imageURL from "../img/2304226.png";

export default function AdminDashboard() {
    return (
        <div className="space-y-5">
            <div className="w-full h-16 bg-[#00203fff]">
                <h2 className="text-[#adefd1ff] font-bold p-5 text-2xl text-center">Welcome to Admin Dashboard</h2>
            </div>
            <div className="bg-gray-100 w-full h-full p-5">
                <div className="grid grid-cols-[2fr_1fr]">
                    <div className="flex flex-col items-center">
                        <img src={imageURL} alt="Admin Dashboard" className="max-w-full h-auto" />
                        <p className="mt-4 text-lg text-center text-gray-700">
                            Manage your bookings, users, and hotels efficiently. Use the navigation links below to access the different management sections of the dashboard.
                        </p>
                    </div>
                    <div className="grid grid-rows-5 p-10 gap-4">
                        <div>
                            <Link to='/list-categories'
                                className="border rounded-3xl px-5 py-3 bg-[#00203fff] text-[#adefd1ff] text-lg font-bold hover:bg-[#adefd1ff] hover:text-[#00203fff] transition duration-300"
                            >View and Manage Hotels Type</Link>
                        </div>
                        <div>
                            <Link to='/list-hotels'
                                className="border rounded-3xl px-5 py-3 bg-[#00203fff] text-[#adefd1ff] text-lg font-bold hover:bg-[#adefd1ff] hover:text-[#00203fff] transition duration-300"
                            >View and Manage Hotels</Link>
                        </div>
                        <div>
                            <Link to='/list-users'
                                className="border rounded-3xl px-5 py-3 bg-[#00203fff] text-[#adefd1ff] text-lg font-bold hover:bg-[#adefd1ff] hover:text-[#00203fff] transition duration-300"
                            >Access User Management</Link>
                        </div>
                        <div>
                            <Link to='/list-bookings'
                                className="border rounded-3xl px-5 py-3 bg-[#00203fff] text-[#adefd1ff] text-lg font-bold hover:bg-[#adefd1ff] hover:text-[#00203fff] transition duration-300"
                            >Manage All Bookings</Link>
                        </div>
                        {/* <div>
                            <Link to='/manager-profile'
                                className="border rounded-3xl px-5 py-3 bg-[#00203fff] text-[#adefd1ff] text-lg font-bold hover:bg-[#adefd1ff] hover:text-[#00203fff] transition duration-300"
                            >Update Your Profile</Link>
                        </div> */}
                    </div>
                </div>
            </div>
        </div>
    );
};