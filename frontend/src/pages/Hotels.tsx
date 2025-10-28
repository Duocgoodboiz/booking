import { useSearchContext } from "@/contexts/SearchContext";
import React, { useState } from "react";
import { useQuery } from "react-query";
import * as hotelApiClient from "@/api/hotel-api-client";
import StarRatingFilter from "@/components/hotel/StarRatingFilter";
import HotelTypesFilter from "@/components/hotel/HotelTypesFilter";
import FacilitiesFilter from "@/components/hotel/FacilitiesFilter";
import PriceFilter from "@/components/hotel/PriceFilter";
import HotelResultsCard from "@/components/hotel/HotelResultsCard";
import Pagination from "@/components/Pagination";
import SearchBar from "@/components/SearchBar";

export default function Hotels() {
    const search = useSearchContext();
    const [page, setPage] = useState<number>(1);
    const [selectedStars, setSelectedStars] = useState<string[]>([]);
    const [selectedHotelTypes, setSelectedHotelTypes] = useState<string[]>([]);
    const [selectedFacilities, setSelectedFacilities] = useState<string[]>([]);
    const [selectedPrice, setSelectedPrice] = useState<number | undefined>();

    const searchParams = {
        destination: search.destination,
        checkIn: search.checkIn.toISOString(),
        checkOut: search.checkOut.toISOString(),
        adultMax: search.adultMax.toString(),
        childMax: search.childMax.toString(),
        page: page.toString(),
        stars: selectedStars,
        categoryId: selectedHotelTypes,
        facilities: selectedFacilities,
        maxPrice: selectedPrice?.toString(),
    }
    const { data: hotelData } = useQuery(["fetchAllAndSearchHotels", searchParams], () =>
        hotelApiClient.fetchAllAndSearchHotels(searchParams)
    );
    if (!hotelData) {
        return <>Loading....</>
    }
    const handleStarChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const starRating = event.target.value;

        setSelectedStars((prevStars) =>
            event.target.checked
                ? [...prevStars, starRating]
                : prevStars.filter((star) => star !== starRating)
        )
    }
    const handleHotelTypeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const hotelType = event.target.value;

        setSelectedHotelTypes((prevHotelTypes) =>
            event.target.checked
                ? [...prevHotelTypes, hotelType]
                : prevHotelTypes.filter((type) => type !== hotelType)
        )
    }
    const handleHotelFacilityChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const hotelFacility = event.target.value;

        setSelectedFacilities((prevHotelFacitlity) =>
            event.target.checked
                ? [...prevHotelFacitlity, hotelFacility]
                : prevHotelFacitlity.filter((type) => type !== hotelFacility)
        )
    }

    return (
        <>
            <div className=" mx-auto mb-4">
                <SearchBar />
            </div>
            <div className="grid grid-cols-[1fr_2fr] lg:grid-col-[250px_1fr] gap-5">
                <div className="rounded-lg border border-slate-300 p-5 h-fit sticky top-10">
                    <div className="space-x-5">
                        <h3 className="text-lg font-semibold border-b border-slate-300 p-5">
                            Filter by:
                        </h3>
                        <StarRatingFilter
                            selectedStars={selectedStars}
                            onChange={handleStarChange}
                        />
                        <HotelTypesFilter
                            selectedHotelTypes={selectedHotelTypes}
                            onChange={handleHotelTypeChange}
                        />
                        <FacilitiesFilter
                            selectedFacilities={selectedFacilities}
                            onChange={handleHotelFacilityChange}
                        />
                        <PriceFilter
                            selectedPrice={selectedPrice}
                            onChange={(value?: number) => setSelectedPrice(value)}
                        />
                    </div>
                </div>
                <div className="flex flex-col gap-5">
                    <div className="flex justify-between items-center">
                        <span className="text-xl font-bold">
                            {hotelData?.pagination.total} Hotels found {" "}
                            {search.destination ? `in ${search.destination}` : ""}
                        </span>
                    </div>

                    {hotelData?.data.map((hotel) => (
                        <HotelResultsCard hotel={hotel} />
                    ))}
                    <div>
                        <Pagination
                            page={hotelData?.pagination.page || 1}
                            pages={hotelData?.pagination.pages || 1}
                            onChangePage={(page) => setPage(page)}
                        />
                    </div>
                </div>
            </div>
        </>

    )
}