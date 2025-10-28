import { useMutation, useQuery, useQueryClient } from "react-query";
import { HotelType } from "../../../backend/src/shared/types";
import * as userApiClient from "@/api/user-api-client";
import React, { useState } from "react";
import * as commentApiClient from "@/api/comment-api-client";
import { useAppContext } from "@/contexts/AppContext";

type Props = {
    hotel?: HotelType;
};

export default function Comments({ hotel }: Props) {
    const [content, setContent] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [editCommentId, setEditCommentId] = useState<string | null>(null);
    const [editContent, setEditContent] = useState<string | null>(null);
    const [deleteCommentId, setDeleteCommentId] = useState<string | null>(null);
    const [activeCommentId, setActiveCommentId] = useState(null);

    const queryClient = useQueryClient();
    const { showToast } = useAppContext();

    const { data: userData } = useQuery("fetchCurrentUser", userApiClient.fetchCurrentUser);
    const hotelId = hotel?._id;

    const { data: commentData } = useQuery(["fetchAllCommentsByHotel", hotelId],
        () => commentApiClient.fetchAllCommentsByHotel(hotelId as any), {
        enabled: !!hotelId,
    }
    );
    const { mutate: addComment, isLoading: loadingComment } = useMutation(commentApiClient.addComment, {
        onSuccess: () => {
            queryClient.invalidateQueries("fetchAllCommentsByHotel");
            showToast({ message: "Comment Successful!", type: "SUCCESS" });
            setContent("")
        },
        onError: (error: Error) => {
            showToast({ message: error.message, type: "ERROR" });
        }
    });

    const { mutate: editComment } = useMutation(commentApiClient.editComment, {
        onSuccess: () => {
            queryClient.invalidateQueries(["fetchAllCommentsByHotel"]); // Làm mới danh sách bình luận sau khi cập nhật
            setEditCommentId(null); // Đóng form chỉnh sửa
            showToast({ message: "Comment updated!", type: "SUCCESS" });
        },
        onError: (error: Error) => {
            showToast({ message: error.message, type: "ERROR" });
        },
    });
    const { mutate: deleteComment } = useMutation(commentApiClient.deleteComment, {
        onSuccess: () => {
            queryClient.resetQueries(); // Làm mới danh sách bình luận sau khi cập nhật
            setDeleteCommentId(null); // Đóng form chỉnh sửa
            showToast({ message: "Comment delete!", type: "SUCCESS" });
        },
        onError: (error: Error) => {
            showToast({ message: error.message, type: "ERROR" });
        },
    });

    const handleChangeContent = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
        const value = event.target.value;
        if (!value) {
            setError("You have to fill out the information!");
            setContent("");
            setTimeout(() => setError(null), 2000);
            return;
        }
        setError(null);
        setContent(value);
    };

    const handleChangeEditContent = (event: React.ChangeEvent<HTMLInputElement>) => {
        const value = event.target.value;
        setEditContent(value);
    };

    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        const commentForm = {
            userId: userData?._id,
            hotelId: hotel?._id,
            content: content
        };
        addComment(commentForm);
    };

    const handleEdit = (event: React.FormEvent) => {
        event.preventDefault();
        if (editCommentId && editContent) {
            editComment({ id: editCommentId, content: editContent });
        }
    };
    const handleDelete = (event: React.MouseEvent<HTMLButtonElement, MouseEvent>, commentId: string) => {
        event.preventDefault();
        const isConfirm = window.confirm("Are you sure you want to the delete comment?");
        if (isConfirm) {
            deleteComment(commentId);
        }
    };

    if (!commentData) {
        return <>Loading...</>;
    }
    console.log(deleteCommentId);

    return (
        <div className="py-10">
            <h3 className="text-2xl font-bold mb-4">Comments</h3>
            <form className="space-y-4" onSubmit={handleSubmit}>
                <textarea
                    className="w-full p-4 border rounded-lg"
                    rows={4}
                    value={content || ""}
                    onChange={handleChangeContent}
                    placeholder="Write your comment here..."
                ></textarea>
                {error && <span className="text-red-500 font-semibold">{error}</span>}
                <button type="submit" className="px-6 py-2 bg-blue-600 text-white rounded-lg font-semibold">
                    {loadingComment ? "Comment...." : "Comment"}
                </button>
            </form>

            <div className="mt-8">
                {commentData.length > 0 ? (
                    commentData.map((comment: any) => (
                        <div key={comment._id} className="flex flex-row justify-between mb-4 p-4 bg-gray-100 rounded-lg">
                            <div className="mx-2">
                                <p className="font-bold">{comment.userId.firstName + " " + comment.userId.lastName}</p>
                                <p className="whitespace-pre-wrap">{comment.content}</p>
                            </div>
                            <div className="mx-2">
                                {comment.userId._id === userData?._id && (
                                    <>
                                        {activeCommentId !== comment._id ? (
                                            <span className="text-3xl font-bold p-2">
                                                <button onClick={() => { setActiveCommentId(comment._id) }}>
                                                    ...
                                                </button>
                                            </span>
                                        ) : (
                                            <div className="relative flex flex-col p-4 border rounded-lg shadow-md bg-white">
                                                <button
                                                    className="absolute top-1 right-1 mb-10 font-bold flex justify-center items-center border-2 h-5 w-5 text-gray-600 hover:text-gray-900"
                                                    onClick={() => { setActiveCommentId(null), setEditCommentId(null) }}
                                                >
                                                    X
                                                </button>

                                                <div className="flex flex-row justify-between items-center mt-5">
                                                    <div className="flex space-x-2">
                                                        <button
                                                            className="px-4 py-2 text-white bg-blue-500 rounded hover:bg-blue-600 transition"
                                                            onClick={() => setEditCommentId(comment._id)}
                                                        >
                                                            Edit
                                                        </button>
                                                        <button
                                                            className="px-4 py-2 text-white bg-red-500 rounded hover:bg-red-600 transition"
                                                            onClick={(event) => handleDelete(event, comment._id)}
                                                        >
                                                            Delete
                                                        </button>
                                                    </div>
                                                </div>

                                                {editCommentId === comment._id && (
                                                    <form onSubmit={handleEdit} className="flex flex-col space-y-2">
                                                        <input
                                                            type="text"
                                                            value={editContent || ""}
                                                            onChange={handleChangeEditContent}
                                                            className="border rounded-lg p-2 w-full"
                                                            placeholder="Edit your comment"
                                                        />
                                                        <button type="submit" className="px-4 py-2 text-white bg-green-500 rounded hover:bg-green-600 transition">
                                                            Submit
                                                        </button>
                                                    </form>
                                                )}
                                            </div>
                                        )}
                                    </>
                                )}
                            </div>
                        </div>
                    ))
                ) : (
                    <p className="text-gray-500">No comments yet. Be the first to comment!</p>
                )}
            </div>
        </div>
    );
}