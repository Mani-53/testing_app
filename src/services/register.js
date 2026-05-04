import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
export const registerApi = createApi({
    reducerPath: "registerApi",
    baseQuery: fetchBaseQuery({ baseUrl: import.meta.env.BASE_URL }),
    endpoints: (builder) => ({
        registerUser: builder.mutation({
            query: (user) => ({
                url: "/register",
                method: "POST",
                body: user
            })
        })
    })
})
export const { useRegisterUserMutation } = registerApi