import { useFormContext } from "react-hook-form"
import { HotelFormEditData } from "./ManageEditHotelForm"


export default function RoomCountLevelEdit() {
    const {
        register,
        formState: { errors }
    } = useFormContext<HotelFormEditData>()

    return (
        <div>
            <h2 className="text-3xl font-bold mb-3">Room Level</h2>
            <div className="grid grid-cols-3 p-6 gap-5 bg-gray-300">
                <label className="text-gray-700 text-sm font-semibold">
                    Level 1
                    <input type="number"
                        className="border rounded w-full py-2 px-3 font-normal"
                        min={1}
                        {...register("roomCountLevel.level1", { required: "This field is required!" })}
                    />
                    {errors.roomCountLevel?.level1 && (
                        <span className="text-red-500 text-sm font-semibold">{errors.roomCountLevel.level1.message}</span>
                    )}
                </label>
                <label className="text-gray-700 text-sm font-semibold">
                    Level 2
                    <input type="number"
                        className="border rounded w-full py-2 px-3 font-normal"
                        min={1}
                        {...register("roomCountLevel.level2", { required: "This field is required!" })}
                    />
                    {errors.roomCountLevel?.level2 && (
                        <span className="text-red-500 text-sm font-semibold">{errors.roomCountLevel?.level2.message}</span>
                    )}
                </label>
                <label className="text-gray-700 text-sm font-semibold">
                    Level 3
                    <input type="number"
                        className="border rounded w-full py-2 px-3 font-normal"
                        min={1}
                        {...register("roomCountLevel.level3", { required: "This field is required!" })}
                    />
                    {errors.roomCountLevel?.level3 && (
                        <span className="text-red-500 text-sm font-semibold">{errors.roomCountLevel?.level3.message}</span>
                    )}
                </label>
            </div>
        </div>
    )
}