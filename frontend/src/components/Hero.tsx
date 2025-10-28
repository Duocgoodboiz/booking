import { useQuery } from "react-query";
import * as userApiClient from "@/api/user-api-client";

const Hero = () => {
    
    
    const { data: userData } = useQuery("fetchCurrentUser", userApiClient.fetchCurrentUser);

    return (
        // bg-gradient-to-r from-blue-600 to-yellow-400 py-6
        <div className="bg-gradient-to-r from-blue-600 to-yellow-400 pb-12">
            <div className="container mx-auto flex flex-col gap-2">
                <h1 className="xs:text-lg md:text-5xl text-white font-bold">
                   Welcome {userData ? userData?.firstName + " " + userData?.lastName : "to BookingApp"}
                </h1>
                <p className="xs:text-lg md:text-2xl text-white">
                    Search low prices on hotels for your dream vacation...
                </p>
            </div>
        </div>
    )
}

export default Hero;