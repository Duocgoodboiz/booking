import { useFormContext } from "react-hook-form"
import { HotelFormEditData } from "../ManageEditHotelForm/ManageEditHotelForm"
import * as categoryApiClient from "@/api/category-api-client";
import { useQuery } from "react-query";


export default function TypeEditSection() {
    const {
        register, formState: { errors }, watch
    } = useFormContext<HotelFormEditData>()

    const { data: listCategories } = useQuery(
        "fetchCategoriesForAdmin",
        categoryApiClient.fetchCategoriesForAdmin
    )
    if (!listCategories) {
        return <>Loading...</>
    }
    const typeWatch = watch("categoryId");

    return (
        <div>
            <h2 className="text-2xl font-bold mb-3">Type</h2>
            <div className="grid grid-cols-5 gap-2">
                {listCategories?.map((item) => (
                    <label
                        key={item._id}
                        className={
                            typeWatch === item._id
                                ? "cursor-pointer bg-blue-300 text-sm rounded-full px-4 py-2 font-semibold"
                                : "cursor-pointer bg-gray-300 text-sm rounded-full px-4 py-2 font-semibold"
                        }>
                        <input type="radio" className="hidden" value={item._id}
                            {...register("categoryId", { required: "This field is required!" })}
                        />
                        <span>{item.name}</span>
                    </label>
                ))}
            </div>
            {errors.categoryId && (
                <span className="text-red-500">{errors.categoryId.message}</span>
            )}
        </div>
    )
}