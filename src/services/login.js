import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
export const loginApi = createApi({
    reducerPath: "loginApi",
    baseQuery: fetchBaseQuery({ baseUrl: import.meta.env.BASE_URL }),
    endpoints: (builder) => ({
        loginuser: builder.mutation({
            query: (user) => ({
                url: "/login",
                method: "POST",
                body: user,
            })
        })
    })
})
export const { useLoginuserMutation } = loginApi;