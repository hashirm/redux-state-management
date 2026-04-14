import accountReducer from './features/accounts/AccountSplice';
import customerReducer from './features/customers/CustomerSplice';
// import {applyMiddleware, combineReducers, createStore} from 'redux';
// import {thunk} from 'redux-thunk';

import { configureStore } from '@reduxjs/toolkit';






// const rootReducer = combineReducers({
//     accountReducer:accountReducer,
//     customerReducer:customerReducer
// })

const store = configureStore({
    reducer:{
        accountReducer: accountReducer,
        customerReducer:customerReducer
    }
}
    
);

export default store;

