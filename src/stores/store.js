import storage from "redux-persist/lib/storage"; 
import { combineReducers, configureStore } from "@reduxjs/toolkit";
import persistReducer from "redux-persist/es/persistReducer";
import persistStore from "redux-persist/es/persistStore";
import authReducer from "../stores/authSlice"
import staffReducer from "../stores/staffSlice"
import guestReducer from "../stores/guestSlice"
import roomReducer from "./roomSlice";
import reservationReducer from "./reservationSlice"
import financeReducer from "./financeSlice"
import paymentReducer from "./paymentSlice";
import expenseReducer from "./expenseSlice";
import dashboardReducer from "./dashboardSlice"
import fileUploadReducer from "./fileUploadSlice";
const persistConfig={
    key:"root",
    storage,
}
const rootReducer = combineReducers({
  auth: authReducer,
  staff:staffReducer,
  guest:guestReducer,
  room:roomReducer,
  reservation:reservationReducer,
  finance:financeReducer,
  payment: paymentReducer,
  expense:expenseReducer,
  dashboard: dashboardReducer,
  fileUpload:fileUploadReducer,
})

const persistedReducer =persistReducer(persistConfig,rootReducer);

export const store=configureStore({
    reducer:persistedReducer,
    middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
})
export const persistor =persistStore(store);
export default store;