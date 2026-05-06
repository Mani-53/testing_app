import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
export const productApi = createApi({
    reducerPath: "productApi",
    baseQuery: fetchBaseQuery({ baseUrl: import.meta.env.BASE_URL }),
    endpoints: (builder) => ({
        addproduct: builder.mutation({
            query: () => ({
                url: "/addproduct",
                method: "POST",
                body: product
            })
        })
    })
})
export const { useAddproductMutation } = productApi