import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    fullname:"",
    nationalID:"",
    createAt:""
}

const customeSplice = createSlice({
    name:"customer",
    initialState,
    reducers:{
        createCustomer:{
            prepare(fullname, nationalID){
                return{
                    payload:{fullname, nationalID}
                }
            },
            reducer(state, action){            
                state.fullname = action.payload.fullname;
                state.nationalID = action.payload.nationalID;      

            }
        },
        updateName(state, action){
            state.fullname = action.payload.fullname;
        }
        
    }
})

export const {createCustomer, updateName} = customeSplice.actions;

export default customeSplice.reducer;

// export default function customerReducer(state = customerInitialState, action){
//     switch(action.type){
//         case 'customer/createCustomer':
//             return {...state, fullname:action.payload.fullname, nationalID:action.payload.nationalID}
//         case 'update/updateName':
//             return {...state, fullname:state.fullname}
//         default:
//             return state
//     }
// }

// export function createCustomer(fullname, nationalID){
//     return {type:'customer/createCustomer', payload:{fullname:fullname, nationalID:nationalID}}
// }

// export function updateName(fullname){
//     return {type:'update/updateName', payload:{fullname:fullname}}
// }