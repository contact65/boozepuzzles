import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const CouponsApi = createApi({
  reducerPath: 'couponsApi',
  baseQuery: fetchBaseQuery({
    baseUrl: '/api/v1/admin',
  }),
  tagTypes: ['Coupons'],
  endpoints: (builder) => ({
    uploadCoupons: builder.mutation({
      query: ({ token, file }) => ({
        url: '/coupons',
        method: 'POST',
        body: file,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }),
      invalidatesTags: ['Coupons'],
    }),
  }),
});

export const { useUploadCouponsMutation } = CouponsApi;
