import React, { useEffect, useState } from "react";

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
      <h1>Orders</h1>
      {orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        <table border="1" cellPadding="8" style={{ borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Customer ID</th>
              <th>Expiration</th>
              <th>Order Date</th>
              <th>Price List</th>
              <th>Period Start</th>
              <th>Period End</th>
              <th>Duration</th>
              <th>Created At</th>
              <th>Updated At</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id}>
                <td>{order.id}</td>
                <td>{order.customer_id}</td>
                <td>{formatDate(order.Expiration)}</td>
                <td>{formatDate(order.orderdate)}</td>
                <td>{order.priceList}</td>
                <td>{formatDate(order.period_start)}</td>
                <td>{formatDate(order.period_end)}</td>
                <td>{order.duration}</td>
                <td>{formatDate(order.created_at)}</td>
                <td>{formatDate(order.updated_at)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default OrdersCard;
