import React, { useEffect, useState } from 'react';
import { useMutation } from 'react-query';
import * as bookingApiClient from "@/api/booking-api-client"
import { HotelType, UserType } from '../../../../backend/src/shared/types';
import { useAppContext } from '@/contexts/AppContext';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

interface BookingFormProps {
    currentUser?: UserType;
    hotel?: HotelType;
}

interface BookingResponse {
    _id: string;
    bookingCode: string;
    qrCodeDataUrl?: string;
}
interface RoomCountLevel {
    level1: number;
    level2: number;
    level3: number;
}

const BookingForm = ({ hotel, currentUser }: BookingFormProps) => {
    const [adultBookingCount, setAdultBookingCount] = useState(1);
    const [childBookingCount, setChildBookingCount] = useState(0);
    const [bookingInfo, setBookingInfo] = useState<BookingResponse | null>(null);
    const [checkIn, setCheckIn] = useState<Date | null>(new Date());
    const [checkOut, setCheckout] = useState<Date | null>(new Date());
    const [roomCountLevel, setRoomCountLevel] = useState<RoomCountLevel>({
        level1: 0,
        level2: 0,
        level3: 0
    });
    const [note, setNote] = useState<string>("No requirement!")
    const [error, setError] = useState<string | null>(null);
    const [error2, setError2] = useState<string | null>(null);

    const [errorRoom1, setErrorRoom1] = useState<string | null>(null);
    const [errorRoom2, setErrorRoom2] = useState<string | null>(null);
    const [errorRoom3, setErrorRoom3] = useState<string | null>(null);
    const [totalRoom, setTotalRoom] = useState<number | null>(0)
    const [totalPrice, setTotalPrice] = useState<number>(0);
    const { showToast } = useAppContext();

    const minDate = new Date();
    const maxDate = new Date();
    maxDate.setFullYear(maxDate.getFullYear() + 1);

    const mutation = useMutation(bookingApiClient.addBooking, {
        onSuccess: (data: BookingResponse) => {
            showToast({ message: "Booking Successful!", type: "SUCCESS" })
            setBookingInfo(data)
        },
        onError: (error: any) => {
            showToast({ message: error.message, type: "ERROR" })
        },
    });

    const handleAdultChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const value = parseInt(event.target.value);

        if (hotel && value > hotel.adultMax) {
            setError(`Only accept ${hotel.adultMax} adults in the hotel!`);
            setAdultBookingCount(1);
        } else {
            setError(null); // Clear the error if valid
            setAdultBookingCount(value);
        }
    };
    const handleChildChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const value = parseInt(event.target.value);

        if (hotel && value > hotel.childMax) {
            setError2(`Only accept ${hotel.childMax} children in the hotel!`);
            setChildBookingCount(0);
        } else {
            setError2(null); // Clear the error if valid
            setChildBookingCount(value);
        }
    };

    const handleRoomLevel1 = (event: React.ChangeEvent<HTMLInputElement>) => {
        event.preventDefault();
        const newValue = parseInt(event.target.value); // Đảm bảo không có NaN
        if (newValue > hotel?.roomCountLevel.level1!) {
            setErrorRoom1(`Only ${hotel?.roomCountLevel.level1} rooms`)
            setRoomCountLevel(prevState => {
                const updatedRoomCountLevel = {
                    ...prevState,
                    level1: hotel?.roomCountLevel.level1!
                };
                return updatedRoomCountLevel;
            });
            setTimeout(() => {
                setErrorRoom1(null)
            }, 1000);
        } else {
            setRoomCountLevel(prevState => {
                const updatedRoomCountLevel = {
                    ...prevState,
                    level1: newValue
                };
                // Tính tổng số phòng
                const totalRoom = updatedRoomCountLevel.level1 + updatedRoomCountLevel.level2 + updatedRoomCountLevel.level3;
                setTotalRoom(totalRoom);

                // Kiểm tra điều kiện
                if (totalRoom < 1) {
                    setErrorRoom1("Please book atleast one room");
                } else {
                    setErrorRoom1(null); // Xóa lỗi nếu tổng phòng lớn hơn hoặc bằng 1
                }
                return updatedRoomCountLevel;
            });
        }




    };
    const handleRoomLevel2 = (event: React.ChangeEvent<HTMLInputElement>) => {
        event.preventDefault();
        const newValue = parseInt(event.target.value); // Đảm bảo không có NaN

        if (newValue > hotel?.roomCountLevel.level2!) {
            setErrorRoom2(`Only ${hotel?.roomCountLevel.level2} rooms`)

            setRoomCountLevel(prevState => {
                const updatedRoomCountLevel = {
                    ...prevState,
                    level2: hotel?.roomCountLevel.level2!
                };
                return updatedRoomCountLevel;
            });
            setTimeout(() => {
                setErrorRoom2(null)
            }, 1000);
        } else {
            setRoomCountLevel(prevState => {
                const updatedRoomCountLevel = {
                    ...prevState,
                    level2: newValue
                };
                // Tính tổng số phòng
                const totalRoom = updatedRoomCountLevel.level1 + updatedRoomCountLevel.level2 + updatedRoomCountLevel.level3;
                setTotalRoom(totalRoom);

                // Kiểm tra điều kiện
                if (totalRoom < 1) {
                    setErrorRoom1("Please book atleast one room");
                } else {
                    setErrorRoom1(null); // Xóa lỗi nếu tổng phòng lớn hơn hoặc bằng 1
                }
                return updatedRoomCountLevel;
            });
        }

    }
    const handleRoomLevel3 = (event: React.ChangeEvent<HTMLInputElement>) => {
        event.preventDefault();
        const newValue = parseInt(event.target.value);

        if (newValue > hotel?.roomCountLevel.level3!) {
            setErrorRoom3(`Only ${hotel?.roomCountLevel.level3} rooms`)
            setRoomCountLevel(prevState => {
                const updatedRoomCountLevel = {
                    ...prevState,
                    level3: hotel?.roomCountLevel.level3!
                };
                return updatedRoomCountLevel;
            });
            setTimeout(() => {
                setErrorRoom3(null)
            }, 1000);
        } else {
            setRoomCountLevel(prevState => {
                const updatedRoomCountLevel = {
                    ...prevState,
                    level3: newValue
                };

                // Tính tổng số phòng
                const totalRoom = updatedRoomCountLevel.level1 + updatedRoomCountLevel.level2 + updatedRoomCountLevel.level3;
                setTotalRoom(totalRoom);

                // Kiểm tra điều kiện
                if (totalRoom < 1) {
                    setErrorRoom1("Please book atleast one room");
                } else {
                    setErrorRoom1(null); // Xóa lỗi nếu tổng phòng lớn hơn hoặc bằng 1
                }
                return updatedRoomCountLevel;
            });
        }
    }

    useEffect(() => {
        setTotalPrice((roomCountLevel.level1 * hotel?.pricePerNight!) + (roomCountLevel.level2 * (hotel?.pricePerNight! + 20)) + (roomCountLevel.level3 * (hotel?.pricePerNight! + 30)))
    })
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const bookingData = {
            userId: currentUser?._id,
            hotelId: hotel?._id,
            adultBookingCount: adultBookingCount,
            childBookingCount: childBookingCount,
            checkIn,
            checkOut,
            roomCountLevel: {
                level1: roomCountLevel.level1,
                level2: roomCountLevel.level2,
                level3: roomCountLevel.level3
            },
            note: note,
            totalPrice: totalPrice,
        };
        mutation.mutate(bookingData);
    };
    const checkinShow = checkIn ? checkIn.toLocaleDateString() : "";
    const checkoutShow = checkOut ? checkOut.toLocaleDateString() : "";
    const adultInfor = adultBookingCount.toString();
    const childInfor = childBookingCount.toString();
    const roomInfor1 = roomCountLevel.level1.toString();
    const roomInfor2 = roomCountLevel.level2.toString();
    const roomInfor3 = roomCountLevel.level3.toString();

    return (
        <div className="container mx-auto p-5">
            {!bookingInfo ? (
                <>
                    <form onSubmit={handleSubmit} className='bg-white p-6 rounded-lg shadow-md mx-auto space-y-6'>
                        <div className="flex flex-col gap-5 mx-40 border-2 border-slate-300 rounded-md p-5">
                            <h2 className='text-3xl font-bold text-blue-600 cursor-pointer'>Confirm Booking</h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div>
                                    <label className="text-gray-700 text-md font-bold flex-1">
                                        Adults
                                        <input type="number" className="border-2 rounded w-full py-1 px-2 font-normal"
                                            value={adultBookingCount}
                                            onChange={handleAdultChange}
                                            min={1}
                                            required
                                        />
                                        {error && <span className="text-red-500 font-semibold">{error}</span>}
                                    </label>
                                </div>
                                <div>
                                    <label className="text-gray-700 text-md font-bold flex-1">
                                        Childrens
                                        <input type="number" className="border-2 rounded w-full py-1 px-2 font-normal"
                                            value={childBookingCount}
                                            onChange={handleChildChange}
                                            min={0}
                                            required
                                        />
                                        {error2 && <span className="text-red-500 font-semibold">{error2}</span>}
                                    </label>
                                </div>
                            </div>

                            <span className='text-blue-600 text-xl font-bold'>Room</span>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 -mt-5">
                                <div>
                                    <label className="block text-gray-700 font-bold">
                                        Standard Room
                                        <input
                                            type="number"
                                            className="mt-2 p-2 w-full border rounded focus:ring focus:ring-blue-200 transition"
                                            value={roomCountLevel.level1}
                                            onChange={handleRoomLevel1}
                                            min={0}
                                            required
                                            disabled={hotel?.roomCountLevel?.level1! < 1}
                                        />
                                        {hotel?.roomCountLevel.level1! < 1 && (
                                            <span className="text-orange-400 font-bold">Out of room</span>
                                        )}
                                        {errorRoom1 && <span className='text-red-500'>{errorRoom1}</span>}
                                    </label>
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-bold">
                                        Deluxe Room
                                        <input
                                            type="number"
                                            className="mt-2 p-2 w-full border rounded focus:ring focus:ring-blue-200 transition"
                                            value={roomCountLevel.level2}
                                            onChange={handleRoomLevel2}
                                            min={0}
                                            required
                                            disabled={hotel?.roomCountLevel?.level2! < 1}
                                        />
                                    </label>
                                    {hotel?.roomCountLevel.level2! < 1 && (
                                        <span className="text-orange-400 font-bold">Out of room</span>
                                    )}
                                    {errorRoom2 && <span className="text-red-500">{errorRoom2}</span>}
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-bold">
                                        Luxury Room
                                        <input
                                            type="number"
                                            className="mt-2 p-2 w-full border rounded focus:ring focus:ring-blue-200 transition"
                                            value={roomCountLevel.level3}
                                            onChange={handleRoomLevel3}
                                            min={0}
                                            required
                                            disabled={hotel?.roomCountLevel.level3! < 1}
                                        />
                                    </label>
                                    {hotel?.roomCountLevel.level3! < 1 && (
                                        <span className="text-orange-400 font-bold">Out of room</span>
                                    )}
                                    {errorRoom3 && <span className="text-red-500">{errorRoom3}</span>}
                                </div>
                                <div className="text-lg font-bold text-gray-700">
                                    Total Price: ${totalPrice > 0 ? totalPrice : "0"}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-gray-700 font-bold">Check-In:</label>
                                    <DatePicker
                                        selected={checkIn}
                                        onChange={(date) => setCheckIn(date as Date)}
                                        selectsStart
                                        startDate={checkIn as Date}
                                        endDate={checkOut as Date}
                                        minDate={minDate}
                                        maxDate={maxDate}
                                        required
                                        className="mt-2 p-2 w-full border rounded focus:ring focus:ring-blue-200 transition"
                                        placeholderText='Check-in date......'
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-bold">Check-Out:</label>
                                    <DatePicker
                                        selected={checkOut}
                                        onChange={(date) => setCheckout(date as Date)}
                                        selectsStart
                                        startDate={checkIn as Date}
                                        endDate={checkOut as Date}
                                        minDate={minDate}
                                        maxDate={maxDate}
                                        required
                                        className="mt-2 p-2 w-full border rounded focus:ring focus:ring-blue-200 transition"
                                        placeholderText='Check-out date......'
                                    />
                                </div>

                                <div className="mt-6">
                                    <label className="block text-gray-700 font-bold">
                                        Special Requests/Notes
                                        <textarea
                                            className="mt-2 p-2 w-full border rounded focus:ring focus:ring-blue-200 transition"
                                            value={note}
                                            onChange={(e) => setNote(e.target.value)}
                                        />
                                    </label>
                                </div>
                            </div>

                            <button
                                className=
                                {`border rounded-sm py-2 mx-1 mt-5 text-xl font-bold text-white 
                        ${totalRoom !== 0 ? "bg-blue-600 hover:bg-blue-500" : "bg-gray-500"} hover:text-gray-200`}
                                type="submit" disabled={mutation.isLoading || totalRoom === 0}
                            >
                                {mutation.isLoading ? 'Booking...' : 'Book'}
                            </button>

                        </div>
                    </form>
                </>
            )
                : (
                    <>
                        <div className='p-6 bg-white rounded-lg border-2 border-slate-300 shadow-md max-w-4xl mx-auto'>
                            <h2 className='text-3xl font-bold text-blue-600 cursor-pointer text-center mb-10'>
                                Booking Successful!
                            </h2>
                            <div className="flex flex-col mt-4 md:mt-0 md:ml-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <label className="text-lg font-bold">
                                        Email:
                                        <input
                                            type="text"
                                            className="w-full mt-1 p-2 border rounded bg-gray-100 text-green-600"
                                            value={currentUser?.email}
                                            readOnly
                                        />
                                    </label>
                                    <label className="text-lg font-bold">
                                        Customer:
                                        <input
                                            type="text"
                                            className="w-full mt-1 p-2 border rounded bg-gray-100 text-green-600"
                                            value={currentUser?.firstName + " " + currentUser?.lastName}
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
                                            value={hotel?.name}
                                            readOnly
                                        />
                                    </label>
                                    <label className="text-lg font-bold">
                                        Address:
                                        <input
                                            type="text"
                                            className="w-full mt-1 p-2 border rounded bg-gray-100 text-green-600"
                                            // value={`$${item.hotelId?.pricePerNight || 0}`}
                                            value={hotel?.city + " " + hotel?.country}
                                            readOnly
                                        />
                                    </label>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                                    <label className="text-lg font-bold">
                                        Adults:
                                        <input
                                            type="text"
                                            className="w-full mt-1 p-2 border rounded bg-gray-100 text-green-600"
                                            value={adultInfor}
                                            readOnly
                                        />
                                    </label>
                                    <label className="text-lg font-bold">
                                        Children:
                                        <input
                                            type="text"
                                            className="w-full mt-1 p-2 border rounded bg-gray-100 text-green-600"
                                            value={childInfor}
                                            readOnly
                                        />
                                    </label>
                                    <label className="text-lg font-bold">
                                        Total Price:
                                        <input
                                            type="text"
                                            className="w-full mt-1 p-2 border rounded bg-gray-100 text-green-600"
                                            value={"$" + totalPrice}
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
                                                value={roomInfor1}
                                                readOnly
                                            />
                                        </label>
                                        <label className="text-lg font-semibold mt-2">
                                            Deluxe:
                                            <input
                                                type="text"
                                                className="w-full mt-1 p-2 border rounded bg-gray-100 text-green-600"
                                                value={roomInfor2}
                                                readOnly
                                            />
                                        </label>
                                        <label className="text-lg font-semibold mt-2">
                                            Luxury:
                                            <input
                                                type="text"
                                                className="w-full mt-1 p-2 border rounded bg-gray-100 text-green-600"
                                                value={roomInfor3}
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
                                                value={checkinShow}
                                                readOnly
                                            />
                                        </label>
                                        <label className="text-lg font-semibold mt-2">
                                            Check-Out:
                                            <input
                                                type="text"
                                                className="w-full mt-1 p-2 border rounded bg-gray-100 text-green-600"
                                                value={checkoutShow}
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
                                        value={bookingInfo?.bookingCode}
                                        readOnly
                                    />
                                </label>
                            </div>
                        </div>
                    </>
                )}
        </div>
    );
};

export default BookingForm;
