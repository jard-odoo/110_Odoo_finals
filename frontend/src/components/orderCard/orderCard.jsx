import React, { useEffect, useState } from "react";
import './orderCard.scss'

// Utility to format ISO date strings to readable format
const formatDate = (isoString) => {
  if (!isoString) return "-";
  const date = new Date(isoString);
  return date.toLocaleString(); // or use toLocaleDateString() for date only
};

const OrdersCard = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Replace with your actual API endpoint
    const id = 1;
    const token = localStorage.getItem('auth_token');
    fetch(`${process.env.REACT_APP_BASE_URL}/order/${id}`,
        {
            method: 'GET',
            headers: {
                'Content-type': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        }
    )
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.data)) {
          setOrders(data.data);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching orders:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <div style={{ padding: "20px" }}>
      {orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        <div>
  {orders.map((order) => (
    <>
    <h3 style={{
            'margin-left': '10%'
    }}>
        <strong>ID:</strong> {order.id}</h3>
        <div
        className='order-container'
        key={order.id}
        // style={{
        //     border: "1px solid #ccc",
        //     borderRadius: "8px",
        //     padding: "12px",
        //     marginBottom: "16px",
        //     background: "#fafafa",
        // }}
        >
            <div className="first-column">
                <div><strong>Customer ID:</strong> {order.customer_id}</div>
                <div><strong>Expiration:</strong> {formatDate(order.Expiration)}</div>
                <div><strong>Order Date:</strong> {formatDate(order.orderdate)}</div>
                <div><strong>Price List:</strong> {order.priceList[0]}</div>
            </div>
            <div className="second-column">
                <div><strong>Period Start:</strong> {formatDate(order.period_start)}</div>
                <div><strong>Period End:</strong> {formatDate(order.period_end)}</div>
                <div><strong>Duration:</strong> {order.duration}</div>
                <div><strong>Created At:</strong> {formatDate(order.created_at)}</div>
                <div><strong>Updated At:</strong> {formatDate(order.updated_at)}</div>
            </div>
        </div>
        <div className='order-footer'>
            <button>
                order-list
            </button>
            <div>
                <table>
                    <thead>
                        <tr>
                            <th>
                                Product
                            </th>
                            <th>
                                Quantity
                            </th>
                            <th>
                                Unit Price
                            </th>
                            <th>
                                Tax
                            </th>
                            <th>
                                Sub Total
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {console.log(order)}

                    </tbody>
                </table>
                
                </div>
        </div>
    </>
    ))}
    </div>

      )}
    </div>
  );
};

export default OrdersCard;
 