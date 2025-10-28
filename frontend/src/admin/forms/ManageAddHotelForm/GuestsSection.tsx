import { useFormContext } from "react-hook-form"
import { HotelFormAddData } from "./ManageAddHotelForm"


export default function GuestsSection() {
    const {
        register,
        formState: { errors }
    } = useFormContext<HotelFormAddData>()

    return (
        <div>
            <h2 className="text-3xl font-bold mb-3">Guests</h2>
            <div className="grid grid-cols-2 p-6 gap-5 bg-gray-300">
                <label className="text-gray-700 text-sm font-semibold">
                    Adults
                    <input type="number"
                        className="border rounded w-full py-2 px-3 font-normal"
                        min={1}
                        {...register("adultMax", { required: "This field is required!" })}
                    />
                    {errors.adultMax && (
                        <span className="text-red-500 text-sm font-semibold">{errors.adultMax.message}</span>
                    )}
                </label>
                <label className="text-gray-700 text-sm font-semibold">
                    Children
                    <input type="number"
                        className="border rounded w-full py-2 px-3 font-normal"
                        min={0}
                        {...register("childMax", { required: "This field is required!" })}
                    />
                    {errors.childMax && (
                        <span className="text-red-500 text-sm font-semibold">{errors.childMax.message}</span>
                    )}
                </label>
            </div>
        </div>
    )
}