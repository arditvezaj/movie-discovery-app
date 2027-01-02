import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "../../store";
import type { CategoryPath } from "../../../constants/categories";

const initialState: { category: CategoryPath } = {
  category: "popular",
};

const categorySlice = createSlice({
  name: "category",
  initialState,
  reducers: {
    setCategory: (state, action: PayloadAction<CategoryPath>) => {
      state.category = action.payload;
    },
  },
});

export const { setCategory } = categorySlice.actions;
export default categorySlice.reducer;
export const selectCategory = (state: RootState) => state.category.category;
