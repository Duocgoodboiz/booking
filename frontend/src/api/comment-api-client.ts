import { CommentType } from "../../../backend/src/shared/types";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "";

export const addComment = async (commentData: any) => {
    const response = await fetch(`${API_BASE_URL}/api/comment/add-comment`, {
        method: "POST",
        credentials: "include",
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(commentData),
    });

    if (!response.ok) {
        throw new Error("Please login to comment!")
    }
    return response.json();
}
export const fetchAllCommentsForAdmin = async (): Promise<CommentType[]> => {
    const response = await fetch(`${API_BASE_URL}/api/comment/list-comments`, {
        credentials: "include",
    });
    if (!response.ok) {
        throw new Error("Error fetching hotels!")
    }
    return response.json();
}
export const editComment = async ({
    id,
    content,
}: {
    id: string;
    content: string;
}) => {
    const response = await fetch(`${API_BASE_URL}/api/comment/edit-comment/${id}`, {
        method: "PUT",
        credentials: "include",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ content })
    });
    if (!response.ok) {
        throw new Error("Failed to update hotel type!")
    } 
    return response.json();
    
    
}
export const deleteComment = async (commentId: string) => {
    const response = await fetch(`${API_BASE_URL}/api/comment/delete-comment/${commentId}`, {
        method: "DELETE",
        credentials: "include"
    });
    if (!response.ok) {
        throw new Error("Failed delete hotel!")
    }
    return response.json();
}
export const fetchAllCommentsByHotel = async (hotelId: string): Promise<CommentType[]> => {
    const response = await fetch(`${API_BASE_URL}/api/comment/comments/${hotelId}`, {
        credentials: "include",
    });
    if (!response.ok) {
        throw new Error("Error fetching hotels!")
    }
    return response.json();
}
