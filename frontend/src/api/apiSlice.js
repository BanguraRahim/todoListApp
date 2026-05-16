import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const apiSlice = createApi({
  reducerPath: "api",
  tagTypes: ["Todo"],
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:3500",
  }),

  endpoints: (builder) => ({
    getTodos: builder.query({
      query: () => "/todos",

      providesTags: ["Todo"],
    }),

    addTodo: builder.mutation({
      query: (newTodo) => ({
        url: "/todos",
        method: "POST",
        body: newTodo,
      }),
      invalidatesTags: ["Todo"],
    }),
    updateTodo: builder.mutation({
      query: ({id, text}) => ({
        url: `/todos/${id}`,
        method: "PATCH",
        body: {text},
      }),
      invalidatesTags: ["Todo"],
    }),
    deleteTodo: builder.mutation({
      query: ({id}) => ({
        url: `/todos/${id}`,
        method: "DELETE",
        
      }),
      invalidatesTags: ["Todo"],
    }),
  }),
    
});

export const {
  useGetTodosQuery,
  useAddTodoMutation,
  useUpdateTodoMutation,
  useDeleteTodoMutation
} = apiSlice;