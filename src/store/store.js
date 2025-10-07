import { configureStore } from "@reduxjs/toolkit";
// import counterReducer from "../features/counter/counterSlice";
import taskReducer from '../features/task/taskSlice'

export const store = configureStore ({
    reducer : {
        task : taskReducer
    }
})

// export const store = configureStore({
//     reducer : {
//         counter : counterReducer
//     }
// })

















// import { configureStore } from "@reduxjs/toolkit";
// import counterReducer from '../assets/features/counter/counterSlice';

// export const store = configureStore({
//     reducer : {
//         counter : counterReducer,
//     }
// })