
import React, { useEffect, useState } from "react";
import axios from "axios";
import "./OrderTracking.css";

const OrderTracking = () => {
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("http://localhost:5000/")
      .then((res) => {
        const result = Array.isArray(res.data)
          ? res.data
          : res.data.data || [];

        setOrders(result);

        if (result.length > 0) {
          setSelectedOrder(result[0]);
        }
      })
      .catch((err) => console.log("Error:", err))
      .finally(() => setLoading(false));
  }, []);

  const filteredOrders = orders.filter((item) =>
    String(item.orderId).toLowerCase().includes(search.toLowerCase()) ||
    String(item.orderName).toLowerCase().includes(search.toLowerCase())
  );

  const getStatusIndex = (status) => {
    const stages = [
      "Confirmed",
      "Shipped",
      "In Transit",
      "Out for Delivery",
      "Delivered"
    ];

    return stages.indexOf(status);
  };

  const getStages = (order) => {
    const current = getStatusIndex(order.orderStatus);

    return [
      {
        title: "Order Confirmed",
        description: "Your order has been confirmed",
        date: order.orderedDate,
        time: order.orderedTime
      },
      {
        title: "Shipped",
        description: order.shipmentLocation,
        date: order.shippedDate,
        time: order.shippedTime
      },
      {
        title: "In Transit",
        description: order.transitLocation,
        date: order.transitDate,
        time: order.transitTime
      },
      {
        title: "Out for Delivery",
        description: "Your package is on the way",
        date: "",
        time: ""
      },
      {
        title: "Delivered",
        description: "Package successfully delivered",
        date: order.deliveredDate,
        time: order.deliveredTime
      }
    ].map((stage, index) => ({
      ...stage,
      completed: current >= index
    }));
  };

  const downloadInvoice = () => {
    window.print();
  };

  if (loading) {
    return <div className="loading">Loading your orders...</div>;
  }

  return (
    <div className="tracking-page">

      <main className="main-container">

        <div className="page-heading">
          <div>
            <h1>Order Tracking</h1>
            <p>Track your package and view order information.</p>
          </div>

          <span className="secure-label">
            ✓ Secure Tracking
          </span>
        </div>

        <div className="search-section">
          <span>🔍</span>

          <input
            type="text"
            placeholder="Search by Order ID or Customer Name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <span className="search-count">
            {filteredOrders.length} Orders
          </span>
        </div>

        <div className="dashboard-layout">

          <aside className="order-sidebar">
            <h3>My Orders</h3>

            <p className="sidebar-subtitle">
              Select an order to track
            </p>

            {filteredOrders.map((order) => (
              <div
                className={`order-item ${
                  selectedOrder?.orderId === order.orderId
                    ? "active-order"
                    : ""
                }`}
                key={order.orderId}
                onClick={() => setSelectedOrder(order)}
              >
                <div className="order-item-top">
                  <strong>{order.orderId}</strong>
                  <span>₹{order.orderPrice}</span>
                </div>

                <p>{order.orderProduct}</p>

                <span className="small-status">
                  {order.orderStatus}
                </span>
              </div>
            ))}

            {filteredOrders.length === 0 && (
              <p className="no-orders">
                No orders found.
              </p>
            )}
          </aside>

          <section className="order-content">

            {!selectedOrder ||
            !filteredOrders.some(
              (o) => o.orderId === selectedOrder.orderId
            ) ? (
              <div className="empty-state">
                <h2>No Order Selected</h2>
                <p>
                  Choose an order from the list to view details.
                </p>
              </div>
            ) : (
              <>

                <div className="order-heading-card">
                  <div>
                    <p className="muted-text">
                      Order Details
                    </p>

                    <h2>
                      Order Details - #{selectedOrder.orderId}
                    </h2>

                    <p>
                      Placed on {selectedOrder.orderedDate} at{" "}
                      {selectedOrder.orderedTime}
                    </p>
                  </div>

                  <div className="heading-actions">
                    <span className="status-badge">
                      {selectedOrder.orderStatus}
                    </span>

                    <button
                      className="download-btn"
                      onClick={downloadInvoice}
                    >
                      ↓ Download Invoice
                    </button>
                  </div>
                </div>

                <div className="details-grid">

                  <div className="panel tracking-panel">
                    <div className="panel-heading">
                      <div>
                        <h3>Shipment Tracking</h3>
                        <p>Live order progress</p>
                      </div>

                      <span className="live-tag">
                        ● LIVE
                      </span>
                    </div>

                    <div className="timeline">
                      {getStages(selectedOrder).map((stage, index) => (
                        <div
                          className={`timeline-item ${
                            stage.completed ? "completed" : ""
                          }`}
                          key={index}
                        >
                          <div className="timeline-marker">
                            {stage.completed ? "✓" : index + 1}
                          </div>

                          <div className="timeline-content">
                            <h4>{stage.title}</h4>
                            <p>{stage.description}</p>

                            {stage.date && (
                              <small>
                                {stage.date} · {stage.time}
                              </small>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="right-panels">

                    <div className="panel product-panel">
                      <h3>Product Details</h3>

                      <div className="product-info">
                        <div className="product-image">
                          <img
                            src={selectedOrder.productImage}
                            alt={selectedOrder.orderProduct}
                            onError={(e) => {
                              e.currentTarget.onerror = null;
                              e.currentTarget.src =
                                "https://placehold.co/150x150?text=Product";
                            }}
                          />
                        </div>

                        <div className="product-text">
                          <h4>{selectedOrder.orderProduct}</h4>

                          <p>
                            Product ID: {selectedOrder.productId}
                          </p>

                          <h3>₹{selectedOrder.orderPrice}</h3>
                        </div>
                      </div>

                      <div className="product-footer">
                        <span>Payment Method</span>
                        <strong>{selectedOrder.orderPayment}</strong>
                      </div>
                    </div>

                    <div className="panel delivery-panel">
                      <h3>Delivery Information</h3>

                      <div className="info-row">
                        <span>👤</span>
                        <div>
                          <small>Customer Name</small>
                          <strong>{selectedOrder.orderName}</strong>
                        </div>
                      </div>

                      <div className="info-row">
                        <span>📞</span>
                        <div>
                          <small>Contact Number</small>
                          <strong>{selectedOrder.orderContact}</strong>
                        </div>
                      </div>

                      <div className="info-row">
                        <span>📍</span>
                        <div>
                          <small>Delivery Location</small>
                          <strong>{selectedOrder.orderLocation}</strong>
                        </div>
                      </div>

                      <div className="delivery-footer">
                        <span>Current Status</span>
                        <strong>{selectedOrder.orderStatus}</strong>
                      </div>
                    </div>

                  </div>
                </div>

                <div className="bottom-info">
                  <span>💡</span>
                  <p>
                    Need assistance? Contact our customer support
                    for help with your order.
                  </p>
                </div>

              </>
            )}

          </section>
        </div>
      </main>

      <footer className="footer">
        © 2026 Trackify. Smart and Simple Order Tracking.
      </footer>

    </div>
  );
};

export default OrderTracking;
