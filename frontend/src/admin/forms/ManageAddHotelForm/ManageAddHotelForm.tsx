import { FormProvider, useForm } from "react-hook-form";
import DetailSection from "./DetailSection";
import TypeSection from "./TypeSection";
import FacilitiesSection from "./FacilitiesSection";
import GuestsSection from "./GuestsSection";
import ImagesSection from "./ImagesSection";
import RoomCountLevel from "./RoomCountLevel";

export type HotelFormAddData = {
    name: string;
    city: string;
    country: string;
    description: string;
    categoryId: string;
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
    onSave: (HotelFormData: FormData) => void;
    isLoading: boolean;
}
export default function ManageAddHotelForm({ onSave, isLoading }: Props) {
    const formMethods = useForm<HotelFormAddData>();
    const { handleSubmit } = formMethods;

    const onSubmit = handleSubmit((formDataJson: HotelFormAddData) => {
        //create new form data object && call api
        const formData = new FormData();
        formData.append("name", formDataJson.name);
        formData.append("city", formDataJson.city);
        formData.append("country", formDataJson.country);
        formData.append("description", formDataJson.description);
        formData.append("categoryId", formDataJson.categoryId);
        formData.append("pricePerNight", formDataJson.pricePerNight.toString());
        formData.append("starRating", formDataJson.starRating.toString());
        formData.append("adultMax", formDataJson.adultMax.toString());
        formData.append("childMax", formDataJson.childMax.toString());

        formData.append("roomCountLevel.level1", formDataJson.roomCountLevel.level1.toString());
        formData.append("roomCountLevel.level2", formDataJson.roomCountLevel.level2.toString())
        formData.append("roomCountLevel.level3", formDataJson.roomCountLevel.level3.toString())

        formData.append("status", formDataJson.status);
        formDataJson.facilities.forEach((facility, index) => {
            formData.append(`facilities[${index}]`, facility)
        })
        //[image1.jpg, image2.jpg, imag3.jpg]
        //imageUrls = image1.jpg
        if (formDataJson.imageUrls) {
            formDataJson.imageUrls.forEach((url, index) => {
                formData.append(`imageUrls[${index}]`, url)
            })
        }
        Array.from(formDataJson.imageFiles).forEach((imageFiles) => {
            formData.append(`imageFiles`, imageFiles)
        })
        onSave(formData);
    })
    return (
        <>
            <FormProvider {...formMethods}>
                <form className="flex flex-col gap-10" onSubmit={onSubmit}>
                    <DetailSection />
                    <TypeSection />
                    <FacilitiesSection />
                    <GuestsSection />
                    <RoomCountLevel/>
                    <ImagesSection />
                    <span className="flex justify-end">
                        <button
                            disabled={isLoading}
                            type="submit"
                            className="bg-blue-600 text-white p-2 font-bold hover:bg-blue-500 text-xl disabled:bg-gray-500 rounded-lgk"
                        >
                            {isLoading ? "Saving..." : "Save"}
                        </button>
                    </span>
                </form>
            </FormProvider>
        </>
    )
}