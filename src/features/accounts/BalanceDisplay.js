
function formatCurrency(value) {


  return new Intl.NumberFormat("en", {
    style: "currency",
    currency: "USD",
  }).format(value);
}

function BalanceDisplay({netbalance}) {
  
  return <div className="balance">{ formatCurrency(netbalance)}</div>;
}

export default BalanceDisplay;
