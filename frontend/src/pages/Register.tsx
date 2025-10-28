import { useAppContext } from "@/contexts/AppContext";
import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "react-query";
import { useNavigate } from "react-router-dom";
import * as userApiClient from "../api/user-api-client";

export type RegisterFormData = {
    email: string;
    password: string;
    confirmPassword: string;
    firstName: string;
    lastName: string;
    phoneNumber: string;
}

export default function Register() {
    const queryClient = useQueryClient();
    const navigate = useNavigate();
    const { showToast } = useAppContext();

    const {
        register,
        watch,
        handleSubmit,
        formState: { errors }
    } = useForm<RegisterFormData>();

    const mutation = useMutation(userApiClient.register, {
        onSuccess: async () => {
            showToast({ message: "Registration Success!", type: "SUCCESS" })
            await queryClient.invalidateQueries("validateToken");
            navigate("/")
        },
        onError: (error: Error) => {
            showToast({ message: error.message, type: "ERROR" })
        }
    })
    const onSubmit = handleSubmit((data) => {
        mutation.mutate(data)
    })
    return (
        <form className="flex flex-col gap-5" onSubmit={onSubmit}>
            <h2 className="text-3xl font-bold flex px-10">Create an Account</h2>
            <div className="flex flex-col md:flex-row gap-5 px-10">
                <label className="text-gray-700 text-sm font-bold flex-1">
                    First Name
                    <input type="text"
                        className="border-2 border-gray-300 rounded w-full py-1 px-2 font-normal"
                        {...register("firstName", { required: "This field is required!" })}
                    />
                    {errors.firstName && (
                        <span className="text-red-500">{errors.firstName.message}</span>
                    )}
                </label>
                <label className="text-gray-700 text-sm font-bold flex-1">
                    Last Name
                    <input type="text"
                        className="border-2 border-gray-300 rounded w-full py-1 px-2 font-normal"
                        {...register("lastName", { required: "This field is required!" })}
                    />
                    {errors.lastName && (
                        <span className="text-red-500">{errors.lastName.message}</span>
                    )}
                </label>
            </div>
            <div className="flex flex-col md:flex-row gap-5 px-10">
                <label className="text-gray-700 text-sm font-bold flex-1">
                    Email
                    <input type="email"
                        className="border-2 border-gray-300 rounded w-full py-1 px-2 font-normal"
                        {...register("email", { required: "This field is required!" })}
                    />
                    {errors.email && (
                        <span className="text-red-500">{errors.email.message}</span>
                    )}
                </label>
                <label className="text-gray-700 text-sm font-bold flex-1">
                    Phone Number
                    <input type="number"
                        className="border-2 border-gray-300 rounded w-full py-1 px-2 font-normal"
                        {...register("phoneNumber", { required: "This field is required!" })}
                    />
                    {errors.phoneNumber && (
                        <span className="text-red-500">{errors.phoneNumber.message}</span>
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
                                message: "Password must be at least 6 characters!"
                            },
                        })}
                    />
                    {errors.password && (
                        <span className="text-red-500">{errors.password.message}</span>
                    )}
                </label>
                <label className="text-gray-700 text-sm font-bold flex-1">
                    Confirm Password
                    <input type="password"
                        className="border-2 border-gray-300 rounded w-full py-1 px-2 font-normal"
                        {...register("confirmPassword", {
                            validate: (value) => {
                                if (!value) {
                                    return "This field is required!"
                                } else if (watch("password") !== value) {
                                    return "Your password do not match!"
                                }
                            }
                        })}
                    />
                    {errors.confirmPassword && (
                        <span className="text-red-500">{errors.confirmPassword.message}</span>
                    )}
                </label>
            </div>
            <span className="px-10">
                <button className="bg-blue-600 text-white font-bold hover:bg-blue-500 text-xl p-2 rounded-lg"
                    type="submit"
                >
                    Create Account
                </button>
            </span>
        </form>
    )
}