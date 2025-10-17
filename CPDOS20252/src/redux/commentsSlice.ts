import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface Comments {
    id: string;
    name: string;
    email: string;
    body: string;
}

interface initialState {
    comments: Comment,
}

const initialState = {
    comments : []
}

export const CommentSlice = createSlice({
    name: "comments",
    initialState,
    reducers: {

        setComment: (state, action: PayloadAction <Comments[]>) => {
            state.comments = action.payload;
        },

        addComment: (state, action: PayloadAction) => {

        }


        editComment: (state, action: PayloadAction<Index>) => {
            const findIndex = state.comments.findIndex((comment.id !== comment))

        }
    }
})

//No me dio el tiempo de completar los reducers, pero el editar comentario debería tener una lógica
//que compare el id de cada post y editar aquel que tenga el mismo id que el que encontró el findIndex