import { useQuery } from "react-query";
import * as categoryApiClient from "@/api/category-api-client"

type Props = {
    selectedHotelTypes: string[];
    onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}
export default function HotelTypesFilter({ selectedHotelTypes, onChange }: Props) {
    const {data: categoryData} = useQuery(
        "fetchAllCategories", categoryApiClient.fetchAllCategories
    )
    return (
        <div className="border-b border-slate-300 pb-5">
            <h4 className="text-md font-semibold mb-2">Hotel Type</h4>
            {categoryData?.map((hotelType) => (
                <label className="flex items-center space-x-2">
                    <input type="checkbox"
                        className="rounded"
                        value={hotelType?._id}
                        checked={selectedHotelTypes.includes(hotelType?._id)}
                        onChange={onChange}
                    />
                    <span>{hotelType?.name}</span>
                </label>
            ))}
        </div>
    )
}