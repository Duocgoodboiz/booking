import { CategoryType } from "../../../backend/src/shared/types";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "";

export const addCategory = async (categoryData: { name: string }) => {
    const response = await fetch(`${API_BASE_URL}/api/category/add-category`, {
        method: "POST",
        credentials: "include",
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(categoryData),
    });

    if (!response.ok) {
        throw new Error("Failed to add category!")
    }
    return response.json();
}
export const fetchCategoriesForAdmin = async (): Promise<CategoryType[]> => {
    const response = await fetch(`${API_BASE_URL}/api/category/categories`, {
        credentials: "include",
    });
    if (!response.ok) {
        throw new Error("Error fetching hotels!")
    }
    return response.json();
}
export const editCategory = async (id: string, name: string) => {
    const response = await fetch(`${API_BASE_URL}/api/category/edit-category/${id}`, {
        method: "PUT",
        credentials: "include",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name })
    });
    if (!response.ok) {
        throw new Error("Failed to update hotel type!")
    }
    return response.json();
}
export const deleteCategoryName = async (cateId: string) => {
    const response = await fetch(`${API_BASE_URL}/api/category/delete-category/${cateId}`, {
        method: "DELETE",
        credentials: "include"
    });
    if (!response.ok) {
        throw new Error("Failed delete hotel!")
    }
    return response.json();
}
export const fetchAllCategories = async (): Promise<CategoryType[]> => {
    const response = await fetch(`${API_BASE_URL}/api/category/all-categories`, {
        credentials: "include",
    });
    if (!response.ok) {
        throw new Error("Error fetching hotels!")
    }
    return response.json();
}
