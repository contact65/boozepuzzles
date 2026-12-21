import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const body = {
  textFilter: {
    text: "",
    wildcard: true,
  },
  page: 1,
  pageSize: 24,
  sortOrder: "ASC",
  sortField: "PRODUCT_LIST_ORDER",
  productListIds: [70322],
};

export const tourPackaheAPI = createApi({
  reducerPath: "userOfferApis",
  baseQuery: fetchBaseQuery({
    baseUrl:
      "https://widgets.bokun.io/widgets/f4178d34-acb9-4d81-9d9e-1198608a78c2",
  }),
  endpoints: (builder) => ({
    getDemoData: builder.query({
      query: () => ({
        url: "/search?currency=USD&sessionId=a0366395-dfba-4b2d-ba44-2b85aa17ba7d&lang=en_GB",
        method: "POST",
        body: body,
      }),
    }),
  }),
});

// Export the auto-generated hooks for the API endpoints
export const { useGetDemoDataQuery } = tourPackaheAPI;
