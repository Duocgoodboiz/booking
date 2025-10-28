import { useFormContext } from "react-hook-form";
import { HotelFormAddData } from "./ManageAddHotelForm";
import { useQuery } from "react-query";
import * as categoryApiClient from "@/api/category-api-client";

export default function TypeSection() {
    const {
        register,
        watch,
        formState: { errors }
    } = useFormContext<HotelFormAddData>()
    const { data: listCategories, isLoading } = useQuery(
        "fetchCategoriesForAdmin",
        categoryApiClient.fetchCategoriesForAdmin
    )
    const typeWatch = watch("categoryId");

    if (isLoading || !listCategories) {
        return <>Loading...</>
    }
    return (
        <div>
            <h2 className="text-2xl font-bold mb-3">Type</h2>
            <div className="grid grid-cols-5 gap-2">
                {listCategories.map((item) => (
                    <label
                        key={item._id}
                        className={
                            typeWatch === item._id
                                ? "cursor-pointer bg-blue-300 text-sm rounded-full px-4 py-2 font-semibold"
                                : "cursor-pointer bg-gray-300 text-sm rounded-full px-4 py-2 font-semibold"
                        }>
                        <input type="radio" value={item._id}
                            {...register("categoryId", { required: "This field is required!" })}
                            className="hidden"
                        />
                        <span>{item.name}</span>
                    </label>
                ))}
            </div>
            {errors.categoryId && (
                <span className="text-red-500 text-sm font-semibold">{errors.categoryId.message}</span>
            )}
        </div>
    )
}