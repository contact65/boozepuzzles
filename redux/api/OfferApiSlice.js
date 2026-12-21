import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const UserOfferApi = createApi({
  reducerPath: "userOfferApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "/api/v1/",
  }),
  endpoints: (builder) => ({
    getUserOffers: builder.mutation({
      query: ({ token, filterData }) => ({
        url: "/offer",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        method: "POST",
        body: filterData,
      }),
    }),
    getUserSingleOffer: builder.mutation({
      query: ([token, id]) => ({
        url: `/offer?single=true&id=${id}`,
        headers: {
          Authorization: `Bearer ${token}`,
        },
        method: "POST",
      }),
    }),
  }),
});

// Export the auto-generated hooks for the API endpoints
export const { useGetUserOffersMutation, useGetUserSingleOfferMutation } =
  UserOfferApi;
