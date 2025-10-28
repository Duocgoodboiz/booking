import SearchBar from "@/components/SearchBar";
import * as hotelApiClient from "@/api/hotel-api-client";
import { useQuery } from "react-query";
import LatestDestinationCard from "@/components/LatestDestinationCard";
import { Link } from "react-router-dom";


export default function HomePage() {
    const { data: hotels } = useQuery("fetchHotelByHomePage", () =>
        hotelApiClient.fetchHotelByHomePage());
    const topRowHotels = hotels?.slice(0, 2) || [];
    const bottomRowHotels = hotels?.slice(2, 8) || [];

    return (
        <>
            <div className="mx-auto">
                <SearchBar />
            </div>
            <div className="space-x-3">
                <h2 className="text-3xl font-bold pt-5">Lastest Destinations</h2>
                <p className="py-5">Most recent destinations added by our hosts</p>
                <div className="grid gap-4">
                    <div className="grid md:grid-cols-2 grid-cols-1 gap-4">{topRowHotels.map((hotel) => (
                        <LatestDestinationCard hotel={hotel} />
                    ))}</div>

                    <h2 className="text-3xl font-bold pt-10">Popular Travel Spots</h2>
                    <p className="py-1">Explore the most popular travel spots curated by our hosts.</p>
                    <div className="grid md:grid-cols-3 gap-4 py-10">
                        {bottomRowHotels.map((hotel) => (
                            <LatestDestinationCard hotel={hotel} />
                        ))}
                    </div>
                    <div className="flex justify-center">
                        <Link to="/hotels" className="border text-white font-bold text-xl hover:bg-blue-400 hover:text-gray-200 px-5 py-3 rounded-md bg-blue-500">View More</Link>
                    </div>
                </div>
            </div>
        </>
    )
}