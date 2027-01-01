import { configureStore } from "@reduxjs/toolkit";
import catalogReducer from "./slices/catalogSlice";
import enrollmentReducer from "./slices/enrollmentSlice";
import sessionReducer from "./slices/sessionSlice";

export const store = configureStore({
  reducer: {
    catalog: catalogReducer,
    enrollment: enrollmentReducer,
    session: sessionReducer,
  },
});
