import { FormProvider, useForm } from "react-hook-form";
import DetailEditSection from "./DetailEditSection";
import TypeEditSection from "./TypeEditSection";
import FacilitiesEditSection from "./FacilitiesEditSection";
import GuestsEditSection from "./GuestsEditSection";
import ImagesEditSection from "./ImagesEditSection";
import { HotelType } from "../../../../../backend/src/shared/types";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ObjectId } from "mongoose";
import RoomCountLevelEdit from "./RoomCountLevelEdit";

export type HotelFormEditData = {
    name: string;
    city: string;
    country: string;
    description: string;
    categoryId: ObjectId | string;
    pricePerNight: number;
    starRating: number;
    facilities: string[];
    imageFiles: FileList;
    imageUrls: string[];
    adultMax: number;
    childMax: number;
    roomCountLevel: {
        level1: number;
        level2: number;
        level3: number;
    }
    status: string;
}
type Props = {
    hotel?: HotelType;
    onSave: (hotelFormData: FormData) => void;
    isLoading: boolean;
}
export default function ManageEditHotelForm({ onSave, isLoading, hotel }: Props) {
    const navigate = useNavigate();
    const formMethods = useForm<HotelFormEditData>();
    const { handleSubmit, reset } = formMethods;

    useEffect(() => {
        reset(hotel)
    }, [hotel, reset])
    const onSubmit = handleSubmit((formDataJson: HotelFormEditData) => {
        //create form data obj && call api
        const formData = new FormData();
        if (hotel) {
            formData.append("hotelId", hotel._id);
        }
        formData.append("name", formDataJson.name);
        formData.append("city", formDataJson.city)
        formData.append("country", formDataJson.country)
        formData.append("description", formDataJson.description);
        formData.append("categoryId", formDataJson.categoryId.toString());
        formData.append("pricePerNight", formDataJson.pricePerNight.toString())
        formData.append("starRating", formDataJson.starRating.toString())
        formData.append("adultMax", formDataJson.adultMax.toString())
        formData.append("childMax", formDataJson.childMax.toString())

        formData.append("roomCountLevel.level1", formDataJson.roomCountLevel.level1.toString());
        formData.append("roomCountLevel.level2", formDataJson.roomCountLevel.level2.toString())
        formData.append("roomCountLevel.level3", formDataJson.roomCountLevel.level3.toString())

        // formData.append("status", formDataJson.status);
        formData.append("status", formDataJson.status)

        formDataJson.facilities.forEach((facility, index) => {
            formData.append(`facilities[${index}]`, facility)
        });
        if (formDataJson.imageUrls) {
            formDataJson.imageUrls.forEach((url, index) => {
                formData.append(`imageUrls[${index}]`, url)
            })
        }
        Array.from(formDataJson.imageFiles).forEach((imageFiles) => {
            formData.append("imageFiles", imageFiles)
        });
        onSave(formData);
        setTimeout(() => {
            navigate("/list-hotels")
        }, 1000);
    })
    return (
        <>
            <FormProvider {...formMethods}>
                <form className="flex flex-col gap-10" onSubmit={onSubmit}>
                    <DetailEditSection />
                    <TypeEditSection />
                    <FacilitiesEditSection />
                    <GuestsEditSection />
                    <RoomCountLevelEdit />
                    <ImagesEditSection />
                    <span className="flex justify-end">
                        <button
                            disabled={isLoading}
                            type="submit"
                            className="bg-blue-600 text-white p-2 font-bold hover:bg-blue-500 text-xl disabled:bg-gray-500"
                        >
                            {isLoading ? "Saving..." : "Save"}
                        </button>
                    </span>
                </form>
            </FormProvider>
        </>
    )
}