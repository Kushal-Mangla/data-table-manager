import { configureStore } from '@reduxjs/toolkit';
import tableReducer from './tableSlice';
import themeReducer from './themeSlice';

export const store = configureStore({
  reducer: {
    table: tableReducer,
    theme: themeReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
