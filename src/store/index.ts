import foodsReducer from './modules/takeaway'
import { configureStore } from '@reduxjs/toolkit';
export type RootState = ReturnType<typeof store.getState>
const store = configureStore({
  reducer: {
    foods: foodsReducer,
  },
})

export default store;