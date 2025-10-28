import { Link } from "react-router-dom";
import { HotelType } from "../../../backend/src/shared/types"

type Props = {
    hotel: HotelType;
}
export default function LatestDestinationCard({ hotel }: Props) {
    return (
        <>
            <Link to={`/detail/${hotel._id}`} className="relative cursor-pointer overflow-hidden rounded-md">
                <div className="h-[350px] ">
                    <img src={hotel.imageUrls[0]}
                        className="w-full h-full object-cover object-center"
                        alt="" />
                </div>
                <div className="absolute bottom-0 p-4 bg-black bg-opacity-50 w-full rounded-b-md">
                    <div className="flex flex-col items-center justify-center">
                        <span className="text-white font-bold tracking-tight text-3xl">
                            {hotel.name}
                        </span>
                        <span className="text-white font-bold tracking-tight text-3xl">
                            {hotel.city} - {hotel.country}
                        </span>
                    </div>

                </div>
            </Link>
        </>
    )
}