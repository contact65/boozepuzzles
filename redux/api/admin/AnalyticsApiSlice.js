import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const AnalyticsApi = createApi({
  reducerPath: 'analyticsApi',
  baseQuery: fetchBaseQuery({
    baseUrl: '/api/v1/admin',
  }),
  tagTypes: ['Analytics'],
  endpoints: (builder) => ({
    getAnalyticsData: builder.query({
      query: ({ token, startDate, endDate }) => ({
        url: `/analytics?startDate=${startDate}&endDate=${endDate}`,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }),
      providesTags: ['Analytics'],
    }),
  }),
});

export const { useGetAnalyticsDataQuery } = AnalyticsApi;
