import { createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { Dispatch } from "redux";
import { FoodState } from "../../types/foods";


const initialState: FoodState = {
  foodsList: [],
  activeIndex: 0,
  cartList: []
};

const foodStore = createSlice({
  name: 'foods',
  initialState,
  reducers:{
    setFoodsList(state, action){
      state.foodsList = action.payload;
    },
    changeActiveIndex(state, action) {
      state.activeIndex = action.payload;
    },
    addCart(state, action){
      const item = state.cartList.find(food => food.id === action.payload.id);
      if (item) {
        item.count++;
      } else {
        state.cartList.push({ ...action.payload, count: 1 }); // 添加新商品到购物车
      }
    },
    increCount(state, action) {
      const item = state.cartList.find(food => food.id === action.payload);
      if (item) {
        item.count++;
      }
    },
    decreCount(state, action) {
      const item = state.cartList.find(food => food.id === action.payload);
      if (item && item.count > 0) {
        item.count--;
        if (item.count === 0) {
          state.cartList = state.cartList.filter(food => food.id !== action.payload); // 从购物车中移除商品
        }
      }
    },
    clearCart(state) {
      state.cartList = [];
    }
  }
})
const { setFoodsList, changeActiveIndex, addCart, increCount, decreCount, clearCart } = foodStore.actions; 
// 异步fun

const fetchFoodsList = () => {
  return async (dispatch: Dispatch) => {
    const res = await axios.get('http://localhost:3004/takeaway')
    dispatch(setFoodsList(res.data))
  }
}

export { fetchFoodsList, changeActiveIndex, addCart, increCount, decreCount, clearCart };

const reducer = foodStore.reducer;
export default reducer;