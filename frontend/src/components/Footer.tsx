export default function Footer() {
    return (
        <div className="bg-gradient-to-r from-blue-600 to-yellow-400 py-10">
            <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Logo và tên ứng dụng */}
                <div className="flex flex-col items-start">
                    <div className="text-3xl text-white font-bold tracking-tighter">
                        BookingApp
                    </div>
                    <p className="text-white mt-2">
                        Your trusted hotel booking platform.
                    </p>
                </div>

                {/* Thông tin liên hệ */}
                <div className="text-white">
                    <h3 className="font-bold tracking-tighter mb-2">Contact Us</h3>
                    <p>Email: support@bookingapp.gmail.com</p>
                    <p>Phone: +1 (234) 567-890</p>
                    <p>Address: 123 Booking Lane, Dublins, Ireland</p>
                </div>

                {/* Điều khoản và Chính sách */}
                <div className="text-white flex flex-col gap-2">
                    <h3 className="font-bold tracking-tighter mb-2">Information</h3>
                    <p className="cursor-pointer">Privacy Policy</p>
                    <p className="cursor-pointer">Terms of Service</p>
                    <p className="cursor-pointer">About Us</p>
                </div>
            </div>

            {/* Footer Responsive */}
            <div className="container mx-auto mt-8 text-center md:text-left">
                <p className="text-white text-sm">&copy; 2024 BookingApp. All rights reserved.</p>
            </div>
        </div>
    )
}
