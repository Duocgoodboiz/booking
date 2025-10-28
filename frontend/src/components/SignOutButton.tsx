import { useAppContext } from "@/contexts/AppContext";
import { useMutation, useQueryClient } from "react-query"
import * as userApiClient from "../api/user-api-client";
import { useNavigate } from "react-router-dom";

export default function SignOutButton() {
    const queryClient = useQueryClient();
    const { showToast } = useAppContext();
    const navigate = useNavigate();
    const mutation = useMutation(userApiClient.signOut, {
        onSuccess: async () => {
            await queryClient.invalidateQueries("validateToken");
            navigate("/")
            await queryClient.clear()
            showToast({ message: "Signed Out!", type: "SUCCESS" })
        },
        onError: (error: Error) => {
            showToast({ message: error.message, type: "ERROR" })
        }
    })
    const handleClick = () => {
        mutation.mutate();
    }
    return (
        <button onClick={handleClick} className="flex bg-white text-lg items-center text-blue-600 px-3 font-bold rounded-lg hover:bg-gray-200 hover:text-blue-800">
            Sign-out
        </button>
    )
}