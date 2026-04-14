

const customerInitialState = {
    fullname:"",
    nationalID:"",
    createAt:""
}

export default function customerReducer(state = customerInitialState, action){
    switch(action.type){
        case 'customer/createCustomer':
            return {...state, fullname:action.payload.fullname, nationalID:action.payload.nationalID}
        case 'update/updateName':
            return {...state, fullname:state.fullname}
        default:
            return state
    }
}

export function createCustomer(fullname, nationalID){
    return {type:'customer/createCustomer', payload:{fullname:fullname, nationalID:nationalID}}
}

export function updateName(fullname){
    return {type:'update/updateName', payload:{fullname:fullname}}
}