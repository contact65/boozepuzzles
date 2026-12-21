import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const analyticsApi = createApi({
  reducerPath: 'offersAnalyticsApi',
  baseQuery: fetchBaseQuery({
    baseUrl: '/api/v1',
  }),
  tagTypes: ['OffersAnalytics'],
  endpoints: (builder) => ({
    recordOfferEvent: builder.mutation({
      query: ({ token, eventType, offerId }) => ({
        url: `/analytics/offer-click`,
        method: 'POST',
        body: { eventType, offerId },
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }),
      invalidatesTags: ['OffersAnalytics'],
    }),
    recordWebsiteVisit: builder.mutation({
      query: () => ({
        url: `/analytics/website-visit`,
        method: 'POST',
      }),
      invalidatesTags: ['WebsiteAnalytics'],
    }),
  }),
});

export const { useRecordOfferEventMutation, useRecordWebsiteVisitMutation } =
  analyticsApi;
