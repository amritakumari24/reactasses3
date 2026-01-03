import {createSlice} from '@reduxjs/toolkit';
const MovieSlice = createSlice({
    name:'movies',
    initialState:[],
    reducers:{
        initialzeMovies:(state,action)=>{
            return action.payload;
        }
    }
});

export const {initialzeMovies}=MovieSlice.actions;
export default MovieSlice.reducer;
