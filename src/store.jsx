import {configureStore} from '@reduxjs/toolkit';
import movieReducer from './reducers/Moviereducer';
import Selectreducer from './reducers/Selectreducer';

export const store=configureStore({
    reducer:{
        movies:movieReducer,
        selectedMovie:Selectreducer,
    }
})