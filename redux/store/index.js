import { configureStore } from '@reduxjs/toolkit';
import { persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import { rootReducer } from './root-reducer';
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

const persistConfig = {
  key: 'bronze-brothers',
  storage: storage,
  whitelist: [],
};
const persistedReducer = persistReducer(persistConfig, rootReducer);
export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }).concat(
      tourPackaheAPI.middleware,
      AuthApi.middleware,
      AdminApi.middleware,
      AdminFaqApi.middleware,
      UtlApis.middleware,
      OfferApi.middleware,
      UserOfferApi.middleware,
      PuzzleApi.middleware,
      DashboardApi.middleware,
      puzzlesApi.middleware,
      analyticsApi.middleware,
      AnalyticsApi.middleware,
      CouponsApi.middleware
    ),
});
