import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const OfferApi = createApi({
  reducerPath: "offerApis",
  baseQuery: fetchBaseQuery({
    baseUrl: "/api/v1/admin",
  }),
  endpoints: (builder) => ({
    getOffers: builder.query({
      query: ([token, page, limit, search]) => ({
        url: `/offer?page=${page}&limit=${limit}&search=${search}`,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }),
    }),
    createOffer: builder.mutation({
      query: ({ token, data }) => ({
        url: `/offer`,
        method: "POST",
        body: data,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }),
    }),
    updateOffer: builder.mutation({
      query: ({ token, data, id }) => ({
        url: `/offer?id=${id}`,
        method: "PUT",
        body: data,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }),
    }),
    deleteOffer: builder.mutation({
      query: ({ token, id }) => ({
        url: `/offer?id=${id}`,
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }),
    }),
  }),
});

// Export the auto-generated hooks for the API endpoints
export const {
  useGetOffersQuery,
  useCreateOfferMutation,
  useDeleteOfferMutation,
  useUpdateOfferMutation,
} = OfferApi;
