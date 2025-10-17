import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const commentApi = createApi({
    reducerPath: "commentApi",
    baseQuery: fetchBaseQuery ({baseUrl: "https://jsonplaceholder.typicode.com/posts/1/comments"}),
    endpoints: (builder) => ({
        getCommentByName: builder.query <Comment, string> ({
            query: (name) => `comment/${name}`,
        }),
    })
});

export const { useGetCommentByNameQuery } = commentApi