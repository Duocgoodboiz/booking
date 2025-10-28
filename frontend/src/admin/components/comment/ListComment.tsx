import { useMutation, useQuery, useQueryClient } from "react-query";
import { HotelType } from "../../../../../backend/src/shared/types"
import * as commentApiClient from "@/api/comment-api-client";
import { useAppContext } from "@/contexts/AppContext";


type Props = {
    hotel?: HotelType
}

export default function ListComment({ hotel }: Props) {

    const hotelId = hotel?._id;
    const queryClient = useQueryClient();
    const { showToast } = useAppContext();

    const { data: commentData } = useQuery(["fetchAllCommentsByHotel", hotelId],
        () => commentApiClient.fetchAllCommentsByHotel(hotelId as any), {
        enabled: !!hotelId,
    }
    );

    const { mutate: deleteComment, isLoading: isLoadingDelete } = useMutation(commentApiClient.deleteComment, {
        onSuccess: () => {
            queryClient.invalidateQueries(["fetchAllCommentsByHotel"]); // Làm mới danh sách bình luận sau khi cập nhật
            showToast({ message: "Comment delete!", type: "SUCCESS" });
        },
        onError: (error: Error) => {
            showToast({ message: error.message, type: "ERROR" });
        },
    });

    const handleDelete = (commentId: string) => {
        deleteComment(commentId);
    };
    return (
        <>
            <div className="mt-8">
                {commentData?.length! > 0 ? (
                    commentData?.map((comment: any) => (
                        <div key={comment._id} className="flex flex-row justify-between mb-4 p-4 bg-gray-100 rounded-lg">
                            <div className="mx-2">
                                <p className="font-bold">{comment.userId.firstName + " " + comment.userId.lastName}</p>
                                <p>{comment.content}</p>
                            </div>
                            <button className="w-16 h-10 p-1 bg-red-600 text-white text-sm font-bold hover:bg-red-500 hover:text-gray-200 mx-1 rounded-lg"
                                onClick={() => handleDelete(comment._id)}>
                                {isLoadingDelete ? "Deleting" : "Delete"}
                            </button>
                        </div>
                    ))
                ) : (
                    <p className="text-gray-500">No comments yet</p>
                )}
            </div>
        </>
    )
}