import { createSlice } from "@reduxjs/toolkit";
import { setSelectedItems } from "../../utils/setSelectedItems";
import { selectTotalPrice } from "../../utils/selectTotalPrice";
import { selectTotalTax } from "../../utils/selectTotalTax";
import { selectGrandTotal } from "../../utils/selectGrandTotal";
import { TProduct } from "../../types/product.type";
import { TProductState } from "../../types/productState.type";

const initialState: TProductState = {
  products: [],
  selectedItems: 0,
  totalPrice: 0,
  tax: 0,
  taxRate: 0.1,
  grandTotal: 0,
};

export const cartSlice = createSlice({
  name: "cart",

  initialState,
  reducers: {
    addToCart: (state, action) => {
      const isExists = state.products.find((product: TProduct) => {
        return product.id === action.payload.id;
      });
      if (!isExists) {
        state.products.push({ ...action.payload, quantity: 1 });
      }
      state.selectedItems = setSelectedItems(state);
      state.totalPrice = selectTotalPrice(state);
      state.tax = selectTotalTax(state);
      state.grandTotal = selectGrandTotal(state);
    },

    updateQuantity: (state: TProductState, action) => {
      state.products.map((product: TProduct) => {
        if (product.id === action.payload.id) {
          if (action.payload.type === "increment") {
            product.quantity!++;
          } else if (action.payload.type === "decrement") {
            if (product.quantity! < 1) {
              product.quantity = 1;
            }
            product.quantity!--;
          }
        }
        return product;
      });
      state.selectedItems = setSelectedItems(state);
      state.totalPrice = selectTotalPrice(state);
      state.tax = selectTotalTax(state);
      state.grandTotal = selectGrandTotal(state);
    },
    clearCart: (state) => {
      state.products = [];
      state.selectedItems = 0;
      state.totalPrice = 0;
      state.tax = 0;
      state.grandTotal = 0;
    },
    removeFromCart: (state, action) => {
      state.products = state.products.filter(
        (product: TProduct) => product.id !== action.payload
      );
      state.selectedItems = setSelectedItems(state);
      state.totalPrice = selectTotalPrice(state);
      state.tax = selectTotalTax(state);
      state.grandTotal = selectGrandTotal(state);
    },
  },
});

export const { addToCart, updateQuantity, clearCart, removeFromCart } =
  cartSlice.actions;

export default cartSlice.reducer;
