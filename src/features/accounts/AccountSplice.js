import { createSlice } from "@reduxjs/toolkit";



const initialState = {
    balance:0,
    loan:0,
    loanPurpose:""
}

const accountSlice = createSlice({
    name:'account',
    initialState,
    reducers:{
        withdraw(state, action){
            state.balance -= action.payload
        },
        
        

    }
})


export default function accountReducer(state = initialState, action){
    switch(action.type){
        case 'account/deposit':
            return {...state, balance:state.balance + action.payload};
        case 'account/withdraw':
            return {...state, balance:state.balance - action.payload};
        case 'account/requestLoan':
            if(state.loan > 0) return state;
            return {...state, 
                loan: action.payload.amount, 
                loanPurpose:action.payload.loanPurpose,
                balance:state.balance + action.payload.amount,
            };
        case 'account/payLoan':
            return {
                ...state,
                loan:0,
                loanPurpose:"",
                balance: state.balance - state.loan
            }
        default:
            return state;
    }
}

export function deposit(amount, currency){
    // const dispatch = useDispatch();
    if(currency === "USD") return {type:'account/deposit', payload:amount}
    return async function(dispatch, getState){

        const res = await fetch(`/latest?amount=${amount}&from=${currency}&to=USD`);
        const data = await res.json();
        console.log(data)
        const converted = data.rates.USD;
        dispatch({type:"account/deposit",payload:converted})

    }
    
    
}

export const {withdraw} = accountSlice.actions;


export function requestLoan(amount, purpose){
    return {type:'account/requestLoan', payload:{amount:amount, loanPurpose:purpose}}
}

export function payLoan(){
    return {type:"account/payLoan"}
}
