import { useParams } from "react-router-dom";
import ManageEditHotelForm from "../forms/ManageEditHotelForm/ManageEditHotelForm";
import { useAppContext } from "@/contexts/AppContext";
import { useMutation, useQuery } from "react-query";
import * as hotelApiClient from "../../api/hotel-api-client";

export default function EditHotel() {
    const { hotelId } = useParams();
    const { showToast } = useAppContext();
    const { data: hotel } = useQuery(
        "fetchHotelByIdForAdmin",
        () => hotelApiClient.fetchHotelByIdForAdmin(hotelId || ''),
        {
            enabled: !!hotelId,
        }
    )

    const { mutate, isLoading } = useMutation(hotelApiClient.editHotel, {
        onSuccess: () => {
            showToast({ message: "Hotel Saved!", type: "SUCCESS" })
        },
        onError: () => {
            showToast({ message: "Error Saving Hotel!", type: "ERROR" })
        }
    })
    const handleSave = (hotelFormData: FormData) => {
        mutate(hotelFormData);
    }
    return (
        <>
            <ManageEditHotelForm hotel={hotel} onSave={handleSave} isLoading={isLoading} />
        </>
    )
}