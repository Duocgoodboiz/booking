import { useAppContext } from "@/contexts/AppContext";
import { Link, useLocation } from "react-router-dom"; // Import useLocation
import SignOutButton from "./SignOutButton";
import { Dropdown, MenuProps } from "antd";
import { CiSettings } from "react-icons/ci";

export default function Header() {
    const { isLogged } = useAppContext();
    const location = useLocation(); // Lấy URL hiện tại
    const items: MenuProps['items'] = [
        {
            key: 'sign',
            label: isLogged ?
                <>
                    <SignOutButton />
                </>
                :
                <>
                    <Link to="/sign-in"
                        className={`flex bg-white text-lg items-center text-blue-600 px-3 font-bold rounded-lg
                     hover:bg-gray-200 hover:text-blue-800 ${location.pathname === '/sign-in' ? 'bg-blue-200' : ''}`}
                    >Sign-in</Link>
                </>,
        },
        { 
            key: 'list-booking',
            label: isLogged && <Link to='/history'
                className={`flex bg-white text-lg items-center text-blue-600 px-3 font-bold rounded-lg 
                hover:bg-gray-200 hover:text-blue-800 ${location.pathname === '/history' ? 'bg-blue-200' : ''}`}
            >History Booking</Link>,
        },
    ];

    return (
        <>
            <div 
            className="bg-gradient-to-r from-blue-600 to-yellow-400 py-6 relative
            md:block pr-1 
            ">
                <div className="container mx-auto flex justify-between">
                    <span className="hidden md:block text-xl md:text-3xl text-white font-bold tracking-tighter">
                        <Link to='/'
                            className="md:text-white md:hover:text-yellow-400 text-yellow-400"
                        >
                            BookingApp
                        </Link>
                    </span>

                    <span className="flex space-x-2">
                        {/* Các liên kết với class active */}
                        <Link to='/'
                            className={`flex items-center text-lg text-white px-3 font-bold hover:bg-blue-600 hover:rounded-lg ${location.pathname === '/' ? 'bg-blue-600 rounded-lg' : ''}`}
                        >Home</Link>

                        <Link to='/hotels'
                            className={`flex items-center text-lg text-white px-3 font-bold hover:bg-blue-600 hover:rounded-lg ${location.pathname === '/hotels' ? 'bg-blue-600 rounded-lg' : ''}`}
                        >Hotels</Link>

                        <Link to='/about'
                            className={`flex items-center text-lg text-white px-3 font-bold hover:bg-blue-600 hover:rounded-lg ${location.pathname === '/about' ? 'bg-blue-600 rounded-lg' : ''}`}
                        >About</Link>

                        <Link to='/contact'
                            className={`flex items-center text-lg text-white px-3 font-bold hover:bg-blue-600 hover:rounded-lg ${location.pathname === '/contact' ? 'bg-blue-600 rounded-lg' : ''}`}
                        >Contact</Link>

                        {/* Dropdown cho Sign-in và History Booking */}
                        <Dropdown
                            menu={{
                                items,
                                selectable: true,
                                activeKey: 'items'
                            }}
                        >
                            <CiSettings className="text-yellow-700 bg-gray-200 hover:bg-yellow-300 hover:text-white w-10 h-10 border rounded-full" />
                        </Dropdown>
                    </span>
                </div>
            </div>
        </>
    );
}
