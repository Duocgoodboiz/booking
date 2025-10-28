import { SignInFormData } from "@/pages/SignIn";
import { RegisterFormData } from "@/pages/Register";
import { UserType } from "../../../backend/src/shared/types";


const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "";

export const fetchCurrentUser = async (): Promise<UserType> => {
    const response = await fetch(`${API_BASE_URL}/api/users/me`, {
        credentials: "include",
    });
    if (!response.ok) {
        throw new Error("Error fetching user!")
    }

    return response.json();
}
export const register = async (formData: RegisterFormData) => {
    const response = await fetch(`${API_BASE_URL}/api/users/register`, {
        method: "POST",
        credentials: "include",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
    });
    const responseBody = await response.json();
    if (!response.ok) {
        throw new Error(responseBody.message);
    }
}
export const validateToken = async () => {
    const response = await fetch(`${API_BASE_URL}/api/users/validate-token`, {
        credentials: "include",
    })
    if (!response.ok) {
        throw new Error("Token invalid!")
    }
    return response.json();
}
export const signIn = async (formData: SignInFormData) => {
    const response = await fetch(`${API_BASE_URL}/api/users/login`, {
        method: "POST",
        credentials: "include",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(formData),
    })
    const responseBody = await response.json();
    if (!response.ok) {
        throw new Error(responseBody.message);
    }
    localStorage.setItem('userId', responseBody.userId);
    localStorage.setItem('role', responseBody.role);
    return responseBody;
}
export const signOut = async () => {
    const response = await fetch(`${API_BASE_URL}/api/users/logout`, {
        credentials: "include",
        method: "POST"
    });
    if (!response.ok) {
        throw new Error("Error during Sign-out");
    }
    localStorage.clear();
}
export const fetchAllUserForAdmin = async (): Promise<UserType[]> => {
    const response = await fetch(`${API_BASE_URL}/api/users/users`, {
        credentials: "include"
    });
    if (!response.ok) {
        throw new Error("Error fetching Users!")
    }
    return response.json();
}
export const changeRoleUserForAdmin = async (id: string, role: string) => {
    const response = await fetch(`${API_BASE_URL}/api/users/change-role/${id}`, {
        method: "PUT",
        credentials: "include",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ role })
    });
    if (!response.ok) {
        throw new Error("Error change role!")
    }
    return response.json();
}
export const searchUserByNameForAdmin = async (name: string) => {
    const response = await fetch(`${API_BASE_URL}/api/users/search/${name}`);

    if (!response.ok) {
        throw new Error("Error search users!");
    }
    return response.json();
}