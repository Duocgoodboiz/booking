import { useFormContext } from "react-hook-form";
import { HotelFormEditData } from "./ManageEditHotelForm"; 


export default function GuestsEditSection() {
    const {
        register, formState: { errors }
    } = useFormContext<HotelFormEditData>()

    return (
        <div>
            <h2 className="text-3xl font-bold mb-3">Guests</h2>
            <div className="grid grid-cols-2 p-6 gap-5 bg-gray-300">
                <label htmlFor="" className="text-gray-700 text-sm font-semibold">
                    Adults
                    <input type="number"
                        className="border rounded w-full py-2 px-3 font-normal"
                        min={1}
                        {...register("adultMax", {
                            required: "This field is required!"
                        })}
                    />
                    {errors.adultMax?.message && (
                        <span className="text-red-500 text-sm font-bold">{errors.adultMax?.message}</span>
                    )}
                </label>
                <label htmlFor="" className="text-gray-700 text-sm font-semibold">
                    Children
                    <input type="number"
                        className="border rounded w-full py-2 px-3 font-normal"
                        min={0}
                        {...register("childMax", {
                            required: "This field is required!"
                        })}
                    />
                    {errors.childMax?.message && (
                        <span className="text-red-500 text-sm font-bold">{errors.childMax?.message}</span>
                    )}
                </label>
            </div>
        </div>
    )
}