import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import {
  mockUser,
  mockProducts,
  mockCustomers,
  mockTransactions,
  mockGeography,
  mockSales,
  mockAdmins,
  mockPerformance,
  mockDashboard,
} from "./mockData";

// Backend Api
export const api = createApi({
  baseQuery: fetchBaseQuery({
    baseUrl:
      process.env.REACT_APP_BASE_URL ||
      "http://localhost:5001",
  }), // base url (unused but kept for structure)
  reducerPath: "adminApi",
  // tags
  tagTypes: [
    "User",
    "Products",
    "Customers",
    "Transactions",
    "Geography",
    "Sales",
    "Admins",
    "Performance",
    "Dashboard",
  ],
  // endpoints
  endpoints: (build) => ({
    getUser: build.query({
      queryFn: (id) => ({ data: mockUser }),
      providesTags: ["User"],
    }),
    getProducts: build.query({
      queryFn: () => ({ data: mockProducts }),
      providesTags: ["Products"],
    }),
    getCustomers: build.query({
      queryFn: () => ({ data: mockCustomers }),
      providesTags: ["Customers"],
    }),
    getTransactions: build.query({
      queryFn: () => ({ data: mockTransactions }),
      providesTags: ["Transactions"],
    }),
    getGeography: build.query({
      queryFn: () => ({ data: mockGeography }),
      providesTags: ["Geography"],
    }),
    getSales: build.query({
      queryFn: () => ({ data: mockSales }),
      providesTags: ["Sales"],
    }),
    getAdmins: build.query({
      queryFn: () => ({ data: mockAdmins }),
      providesTags: ["Admins"],
    }),
    getUserPerformance: build.query({
      queryFn: () => ({ data: mockPerformance }),
      providesTags: ["Performance"],
    }),
    getDashboard: build.query({
      queryFn: () => ({ data: mockDashboard }),
      providesTags: ["Dashboard"],
    }),
  }),
});

// export api endpoints
export const {
  useGetUserQuery,
  useGetProductsQuery,
  useGetCustomersQuery,
  useGetTransactionsQuery,
  useGetGeographyQuery,
  useGetSalesQuery,
  useGetAdminsQuery,
  useGetUserPerformanceQuery,
  useGetDashboardQuery,
} = api;
