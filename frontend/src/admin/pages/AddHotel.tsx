
import { useAppContext } from "@/contexts/AppContext";
import * as hotelApiClient from "../../api/hotel-api-client";
import { useMutation } from "react-query";
import ManageAddHotelForm from "../forms/ManageAddHotelForm/ManageAddHotelForm";

export default function AddHotel() {
    const { showToast } = useAppContext();
    const { mutate, isLoading } = useMutation(hotelApiClient.addHotel, {
        onSuccess: async () => {
            showToast({ message: "Hotel Saved!", type: "SUCCESS" })
        },
        onError: (error: Error) => {
            showToast({ message: error.message, type: "ERROR" })
        }
    })
    const handleSave = (hotelFormData: FormData) => {
        mutate(hotelFormData);
    }
    return (
        <>
            <ManageAddHotelForm onSave={handleSave} isLoading={isLoading} />
        </>
    )
}