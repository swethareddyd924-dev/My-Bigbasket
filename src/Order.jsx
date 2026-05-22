import { useSelector } from 'react-redux';

function Orders() {
    
    let orders = useSelector( State=> State.orders);
    
    console.log(orders);

     let finalOrdersListItems = orders.map((order) => (
    <li key={order.orderId} className="order-card">
      <p className="order-id">order ID: {order.orderId}</p>  
      <p className="order-date">Date: {order.date}</p>
      <ul className="order-items-list">
        {order.items.map((item, itemIndex) => (
          <li key={itemIndex} className="order-item">
            {item.name} - ${item.price} x {item.quantity}
          </li>
        ))}
      </ul>
       <p className="order-total">Total Amount: ${order.totalPrice.toFixed(2)}</p>
    </li>
  ));
  return (
    <div className="orders-container">
      <h1 className="orders-title">📜Your Order History</h1>
      <ol className="orders-list">
        {finalOrdersListItems}
      </ol>
    </div>
  )
}
export default Orders; 