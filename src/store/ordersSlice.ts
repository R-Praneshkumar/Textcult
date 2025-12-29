// src/store/ordersSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface OrderItem {
  name: string;
  qty: string;
  price: string;
  image: string;
}

interface Order {
  id: string;
  date: string;
  total: string;
  status: string;
  items: OrderItem[];
}

interface OrdersState {
  history: Order[];
  loading: boolean;
}

const initialState: OrdersState = {
  history: [],
  loading: false,
};

const ordersSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    setOrders: (state, action: PayloadAction<Order[]>) => {
      state.history = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
  },
});

export const { setOrders, setLoading } = ordersSlice.actions;
export default ordersSlice.reducer;
