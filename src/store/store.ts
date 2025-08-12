import { configureStore } from '@reduxjs/toolkit';
import datacenterReducer from './slices/datacenterSlice';
import energyReducer from './slices/energySlice';
import uiReducer from './slices/uiSlice';

export const store = configureStore({
  reducer: {
    datacenters: datacenterReducer,
    energy: energyReducer,
    ui: uiReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
