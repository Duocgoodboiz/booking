import { useQuery } from "react-query";
import { useParams } from "react-router-dom"
import * as hotelApiClient from "@/api/hotel-api-client";
import { AiFillStar } from "react-icons/ai";
import GuestInfoForm from "@/admin/forms/GuestInfoForm/GuestInfoForm";
import { BiLike } from "react-icons/bi";
import { CiLocationOn } from "react-icons/ci";
import Comments from "@/components/Comments";

export const Detail = () => {
    const { hotelId } = useParams();

    const { data: hotel } = useQuery("fetchHotelById", () =>
        hotelApiClient.fetchHotelById(hotelId as string), {
        enabled: !!hotelId
    });

    if (!hotel) {
        return <>Hotel Not Found!</>
    }
    return (
        <div className="space-x-6">

            <div>
                <div className="flex flex-row">
                    <span className="flex p-5">
                        {Array.from({ length: hotel.starRating }).map(() => (
                            <AiFillStar className="fill-yellow-400" />
                        ))}
                    </span>
                    <BiLike className="my-3 mr-5 -ml-2 size-7" />

                    <span className="flex my-3 mx-2 py-1 px-5 border rounded-lg text-blue-600 font-bold bg-[#dee9f0]">
                        {(hotel.categoryId as any).name}
                    </span>
                    <span className="flex my-3 py-1 mx-2 px-5 border rounded-lg font-semibold bg-gray-200">{hotel.facilities}</span>
                </div>

                <h2 className="text-3xl px-5 pb-5 font-bold cursor-pointer">
                    {hotel.name}
                </h2>
                <div className="text-sm px-5 pb-5 font-semiibold cursor-pointer flex flex-row">
                    <CiLocationOn className="text-blue-400 size-8" />
                    Location: {hotel.city} - {hotel.country}
                </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {hotel.imageUrls.map((image) => (
                    <div className="h-[300px]">
                        <img src={image} alt={hotel.name}
                            className="rounded-md w-full h-full object-cover object-center"
                        />
                    </div>
                ))}
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-2 py-10">
                {hotel.facilities.map((facility) => (
                    <div className="border boder-slate-300 rounded-lg p-3">
                        {facility}
                    </div>
                ))}
            </div>
            <div className="grid grid-cols-1 md:grid grid-col-[2fr_1fr] lg:grid-cols-[2fr_1fr]">
                <div className="whitespace-pre-line  break-words max-w-96">{hotel.description}</div>
                <div className="h-fit">
                    <GuestInfoForm
                        hotelId={hotel._id}
                        status={hotel.status}
                        pricePerNight={hotel.pricePerNight}
                    />
                </div>
            </div>

            {/* Comment Section */}
            <Comments hotel={hotel}/>
        </div>
    )
}