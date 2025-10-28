import { useAppContext } from "@/contexts/AppContext";
import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "react-query";
import { Link, useLocation, useNavigate } from "react-router-dom";
import * as userApiClient from "../api/user-api-client";

export type SignInFormData = {
    email: string;
    password: string;
}
export default function SignIn() {
    const queryClient = useQueryClient();
    const { showToast } = useAppContext();
    const navigate = useNavigate();
    const location = useLocation();
    const {
        register,
        handleSubmit,
        formState: {
            errors
        }
    } = useForm<SignInFormData>();
    const mutation = useMutation(userApiClient.signIn, {
        onSuccess: async () => {
            showToast({ message: "Sign-in Successful!", type: "SUCCESS" });
            await queryClient.invalidateQueries("validateToken");
            const role = localStorage.getItem('role') as 'admin' | 'users' | 'employee';
            if (role === 'admin') {
                navigate("/admin")
            } else if (role === 'employee') {
                navigate("/employee")
            } else {
                navigate(location?.state?.from?.pathname || "/")
            }
            await queryClient.clear()
        },
        onError: (error: Error) => {
            showToast({ message: error.message, type: "ERROR" });
        }
    })
    const onSubmit = handleSubmit((data) => {
        mutation.mutate(data)
    })
    return (
        <form className="flex flex-col gap-5" onSubmit={onSubmit}>
            <h2 className="text-3xl font-bold px-10">Sign-in</h2>
            <div className="flex flex-col md:flex-row gap-5 px-10">
                <label className="text-gray-700 text-sm font-bold flex-1">
                    Email
                    <input type="text"
                        className="border-2 border-gray-300 rounded w-full py-1 px-2 font-normal"
                        {...register("email", { required: "This field is required!" })}
                    />
                    {errors.email && (
                        <span className="text-red-500">{errors.email.message}</span>
                    )}
                </label>
            </div>
            <div className="flex flex-col md:flex-row gap-5 px-10">
                <label className="text-gray-700 text-sm font-bold flex-1">
                    Password
                    <input type="password"
                        className="border-2 border-gray-300 rounded w-full py-1 px-2 font-normal"
                        {...register("password", {
                            required: "This field is required!",
                            minLength: {
                                value: 6,
                                message: "Password must be at least 6 or more characters!"
                            }
                        })}
                    />
                    {errors.password && (
                        <span className="text-red-500">{errors.password.message}</span>
                    )}
                </label>
            </div>
            <span className="flex items-center justify-between px-10">
                <span className="text-lg text-gray-700">
                    Not Registerted! {" "} <Link className="cursor-pointer underline font-bold" to='/register'>Create an Account here!</Link>
                </span>
                <button type="submit"
                    className="bg-blue-600 text-white font-bold hover:bg-blue-500 text-xl p-2 rounded-lg"
                >
                    Login
                </button>
            </span>
        </form>
    )
}