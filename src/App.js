import CreateCustomer from "./features/customers/CreateCustomer";
import Customer from "./features/customers/Customer";
import AccountOperations from "./features/accounts/AccountOperations";
import BalanceDisplay from "./features/accounts/BalanceDisplay";
import { useSelector } from "react-redux";



function App() {

  const customerReducer = useSelector(store => store.customerReducer)
  const netbalance = useSelector(store => store.accountReducer.balance)

 

  return (
    <div>
      <h1>🏦 The React-Redux Bank ⚛️</h1>
      
      { customerReducer.fullname === "" ? <CreateCustomer /> :
      <>
      <Customer />
      <AccountOperations />
      <BalanceDisplay netbalance ={netbalance} />
      </>
      }
    </div>
  );
}

export default App;
