import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const AuthApi = createApi({
  reducerPath: "userOfferApis",
  baseQuery: fetchBaseQuery({
    baseUrl: "/api/v1",
  }),
  tagTypes: ["User"],
  endpoints: (builder) => ({
    createUser: builder.mutation({
      query: (userInfo) => ({
        url: "/user/create-user",
        method: "POST",
        body: userInfo,
      }),
    }),
    loginUser: builder.mutation({
      query: (userInfo) => ({
        url: "/user/login-user",
        method: "POST",
        body: userInfo,
      }),
    }),
    loginViaToken: builder.query({
      query: (token) => ({
        url: "/user/login-user",
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }),
      providesTags: ["User"],
    }),
    initiateRedeem: builder.mutation({
      query: ([token, id]) => ({
        url: `/offer/redeem?id=${id}`,
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }),
      invalidatesTags: ["User"],
    }),
    redeem: builder.mutation({
      query: ([token, id]) => ({
        url: `/offer/redeem?id=${id}`,
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }),
      invalidatesTags: ["User"],
    }),
    deleteOffer: builder.mutation({
      query: ([token, id]) => ({
        url: `/offer/redeem?id=${id}`,
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }),
      invalidatesTags: ["User"],
    }),
  }),
});

// Export the auto-generated hooks for the API endpoints
export const {
  useCreateUserMutation,
  useLoginUserMutation,
  useLoginViaTokenQuery,
  useInitiateRedeemMutation,
  useRedeemMutation,
  useDeleteOfferMutation,
} = AuthApi;
