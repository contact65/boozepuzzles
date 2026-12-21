import { combineReducers } from '@reduxjs/toolkit';
import userReducer from '../slices/userSlice';
import { tourPackaheAPI } from '../api/ApiSlice';
import { AuthApi } from '../api/AuthApiSlice';
import { AdminApi } from '../api/admin/UserApiSlice';
import { AdminFaqApi } from '../api/admin/FaqApiSlice';
import { UtlApis } from '../api/UtlApiSlice';
import { OfferApi } from '../api/admin/OfferApiSlice';
import { UserOfferApi } from '../api/OfferApiSlice';
import { PuzzleApi } from '../api/admin/PuzzleApiSlice';
import { DashboardApi } from '../api/admin/DashboardApiSlice';
import { puzzlesApi } from '../api/PuzzlesApiSlice';
import { AnalyticsApi } from '../api/admin/AnalyticsApiSlice';
import { analyticsApi } from '../api/AnalyticsApiSlice';
import { CouponsApi } from '../api/admin/CouponsApiSlice';

//register all reducers here
export const rootReducer = combineReducers({
  user: userReducer,
  [tourPackaheAPI.reducerPath]: tourPackaheAPI.reducer,
  [AuthApi.reducerPath]: AuthApi.reducer,
  [AdminApi.reducerPath]: AdminApi.reducer,
  [AdminFaqApi.reducerPath]: AdminFaqApi.reducer,
  [UtlApis.reducerPath]: UtlApis.reducer,
  [OfferApi.reducerPath]: OfferApi.reducer,
  [UserOfferApi.reducerPath]: UserOfferApi.reducer,
  [PuzzleApi.reducerPath]: PuzzleApi.reducer,
  [DashboardApi.reducerPath]: DashboardApi.reducer,
  [puzzlesApi.reducerPath]: puzzlesApi.reducer,
  [AnalyticsApi.reducerPath]: AnalyticsApi.reducer,
  [analyticsApi.reducerPath]: analyticsApi.reducer,
  [CouponsApi.reducerPath]: CouponsApi.reducer,
});
