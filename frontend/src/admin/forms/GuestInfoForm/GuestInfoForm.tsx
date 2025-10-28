import { useAppContext } from "@/contexts/AppContext";
import { useLocation, useNavigate } from "react-router-dom";
import "react-datepicker/dist/react-datepicker.css"

type Props = {
    hotelId: string;
    pricePerNight: number;
    status: string;
}
export default function GuestInfoForm({ hotelId, pricePerNight, status }: Props) {
    const { isLogged } = useAppContext();
    const navigate = useNavigate();
    const location = useLocation();


    return (
        <div className="flex flex-col p-4 bg-blue-200 gap-4 rounded-md">
            <h3 className="text-md font-bold cursor-pointer">Price Per Night:
                <span className="uppercase text-green-600"> ${pricePerNight}</span>
            </h3>
            <h3 className="text-md font-bold cursor-pointer">Status Hotel:
                <span className="uppercase text-green-600"> {status == "avaliable" ? " Avaliable" : " Out of room"}</span>
            </h3>
            <div className="grid grid-cols-1 gap-4 items-center">
                {isLogged ? (
                    <>
                        {isLogged && status == 'avaliable' ?
                            <>
                                <button className="bg-blue-600 text-white h-full p-2 font-bold hover:bg-blue-500 text-xl rounded-md"
                                    onClick={() => {
                                        navigate(`/hotels/${hotelId}/booking`) //from hotelID to booking
                                    }}
                                >
                                    Book Now
                                </button>
                            </>
                            :
                            <>
                                <button className="bg-gray-600 text-white h-full p-2 font-bold  text-xl rounded-md"
                                    onClick={() => {
                                        navigate(`/hotels`)
                                    }}
                                    disabled
                                >
                                    Out of room
                                </button>
                            </>
                        }
                    </>

                ) : (
                    <button className="bg-blue-600 text-white h-full p-2 font-bold hover:bg-blue-500 text-xl rounded-md"
                        onClick={() => {
                            navigate("/sign-in", { state: { from: location } })
                        }}
                    >
                        Sign In to Book
                    </button>
                )}
            </div>
        </div>
    )
}