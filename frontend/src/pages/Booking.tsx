import {  useQuery } from "react-query";
import { useParams } from "react-router-dom";
import * as hotelApiClient from "@/api/hotel-api-client";
import * as userApiClient from "@/api/user-api-client"
import ManageBookingForm from "@/forms/BookingForm/ManageBookingForm";
import { BookingType } from "../../../backend/src/shared/types";
import { FormProvider, useForm } from "react-hook-form";

export default function Booking() {
    const { hotelId } = useParams();
    const methods = useForm<BookingType>();
    const { data: hotel } = useQuery("fetchHotelById", () =>
        hotelApiClient.fetchHotelById(hotelId as string), {
        enabled: !!hotelId
    });
    const { data: currentUser } = useQuery(
        "fetchCurrentUser", userApiClient.fetchCurrentUser
    );
    console.log("user", currentUser?.email, "hotel", hotel?._id);

    if (!hotel) {
        return <></>
    }
    return (
        <FormProvider {...methods}>
            <ManageBookingForm currentUser={currentUser}  hotel={hotel}  />
        </FormProvider>
    )
}