import { useSearchContext } from "@/contexts/SearchContext"
import { FormEvent, useState } from "react";
import DatePicker from "react-datepicker";
import { MdTravelExplore } from "react-icons/md";
import { useNavigate } from "react-router-dom";

export default function SearchBar() {
    const search = useSearchContext();
    const [destination, setDestination] = useState<string>(search.destination);
    const [checkIn, setCheckIn] = useState<Date>(search.checkIn);
    const [checkOut, setCheckOut] = useState<Date>(search.checkOut);
    const [adultMax, setAdultCount] = useState<number>(search.adultMax);
    const [childMax, setChildCount] = useState<number>(search.childMax);
    const navigate = useNavigate();

    const handleSubmit = (event: FormEvent) => {
        event.preventDefault();
        search.saveSearchContext(destination, checkIn, checkOut, adultMax, childMax);
        navigate("/hotels");
    }

    const minDate = new Date();
    const maxDate = new Date();
    maxDate.setFullYear(maxDate.getFullYear() + 1);

    return (
        <form onSubmit={handleSubmit}
            className="-mt-8 p-3 bg-gradient-to-r from-blue-600 to-yellow-400 rounded shadow-md 
            grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 items-center gap-4"
        >
            <div className="flex flex-row items-center w-full bg-white p-3 rounded-md">
                <MdTravelExplore className="mr-2" size={25} />
                <input type="text" className="text-md w-full focus:outline-none"
                    value={destination}
                    placeholder="Where are you going?"
                    onChange={(event) => setDestination(event.target.value)}
                />
            </div>

            <div className="flex bg-white gap-2 px-1 py-3 rounded-md w-full">
                <label className="flex items-center w-1/2">
                    Adults:
                    <input type="number"
                        className="w-full ml-2 focus:outline-none font-bold"
                        min={1}
                        max={20}
                        value={adultMax}
                        onChange={(event) => setAdultCount(parseInt(event.target.value))}
                    />
                </label>
                <label className="flex items-center w-1/2">
                    Children:
                    <input type="number"
                        className="w-full ml-2 focus:outline-none font-bold"
                        min={1}
                        max={20}
                        value={childMax}
                        onChange={(event) => setChildCount(parseInt(event.target.value))}
                    />
                </label>
            </div>

            <div className="w-full">
                <DatePicker
                    selected={checkIn}
                    onChange={(date) => setCheckIn(date as Date)}
                    selectsStart
                    startDate={checkIn}
                    endDate={checkOut}
                    minDate={minDate}
                    maxDate={maxDate}
                    placeholderText="Check-in Date"
                    className="w-full bg-white p-3 focus:outline-none rounded-md sm:text-sm md:text-base"
                    wrapperClassName="w-full"
                />
            </div>

            <div className="w-full">
                <DatePicker
                    selected={checkOut}
                    onChange={(date) => setCheckOut(date as Date)}
                    selectsEnd
                    startDate={checkIn}
                    endDate={checkOut}
                    minDate={minDate}
                    maxDate={maxDate}
                    placeholderText="Check-out Date"
                    className="w-full bg-white p-3 focus:outline-none rounded-md sm:text-sm md:text-base"
                    wrapperClassName="w-full"
                />
            </div>

            <div className="w-full flex">
                <button className="w-full bg-blue-600 text-white h-full p-3 border rounded-md font-bold text-lg hover:bg-blue-500">
                    Search
                </button>
                <button
                    className="w-full bg-red-600 text-white h-full p-3 border rounded-md font-bold text-lg hover:bg-red-500"
                    onClick={() => {
                        sessionStorage.clear()
                        setDestination("")
                    }}
                >
                    Clear
                </button>
            </div>
        </form>
    )
}
