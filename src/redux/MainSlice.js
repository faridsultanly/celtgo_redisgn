// MainSlice.js

import { createSlice } from '@reduxjs/toolkit';
import { initialState } from './initialState';

export const MainSlice = createSlice({
    name: 'MAIN_SLICE',
    initialState: initialState,
    reducers: {
        changeStateValue: (state, action) => {
            // Mevcut kod
        },
        setSearchData: (state, action) => {
            state.results = action.payload; // API'den gelen veriyi Redux store'a kaydediyoruz
        },
        resetStateValue: (state, action) => {
            // Mevcut kod
        },
        // Diğer reducer'lar...
    }
});

export const { setSearchData, changeStateValue, resetStateValue, setLoader, hideLoader } = MainSlice.actions;

export const Data = MainSlice.reducer;
