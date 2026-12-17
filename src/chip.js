// import React, { useState, useEffect } from "react";
// import {
//   Box,
//   TextField,
//   Typography,
//   Paper,
//   Stepper,
//   Step,
//   StepLabel,
//   Button,
//   Divider,
// } from "@mui/material";

// export default function OrderTracking() {
//   const [orders, setOrders] = useState([]);
//   const [search, setSearch] = useState("");
//   const [loading, setLoading] = useState(true);

//   // State for creating a new order (POST JSON structure)
//   const [newOrder, setNewOrder] = useState({
//     customerName: "",
//     deliveryAddress: "",
//     phone: "",
//     amount: "",
//     paymentMode: "COD",
//   });

//   const steps = ["Confirmed", "Out for Delivery", "Delivered"];

//   // 1. GET OPERATOR: Fetch live orders from backend
//   const fetchOrders = () => {
//     fetch("http://localhost:5000/orders", {
//       method: "GET",
//     })
//       .then((res) => res.json())
//       .then((data) => {
//         // Expecting GET JSON format: [{ orderID, orderName, orderLoc, orderStatus, orderPay, orderPrice, orderContact }]
//         setOrders(data);
//         setLoading(false);
//       })
//       .catch((err) => {
//         console.error("Failed to fetch orders:", err);
//         setLoading(false);
//       });
//   };

//   useEffect(() => {
//     fetchOrders();
//   }, []);

//   // 2. POST OPERATOR: Send a different JSON format to create a new order
//   const handleCreateOrder = async (e) => {
//     e.preventDefault();

//     // Different JSON structure sent in POST request
//     const postPayload = {
//       orderID: "ORD-" + Math.floor(1000 + Math.random() * 9000),
//       customerDetails: {
//         name: newOrder.customerName,
//         contact: newOrder.phone,
//         address: newOrder.deliveryAddress,
//       },
//       paymentDetails: {
//         method: newOrder.paymentMode,
//         totalAmount: Number(newOrder.amount),
//       },
//       status: "Confirmed",
//     };

//     try {
//       const response = await fetch("http://localhost:5000/orders/create", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(postPayload),
//       });

//       if (response.ok) {
//         alert(`Order Created! Your Order ID is ${postPayload.orderID}`);
//         // Reset form and refresh GET list
//         setNewOrder({
//           customerName: "",
//           deliveryAddress: "",
//           phone: "",
//           amount: "",
//           paymentMode: "COD",
//         });
//         fetchOrders();
//       }
//     } catch (err) {
//       console.error("Failed to create order:", err);
//     }
//   };

//   // Find the matching order when user types an Order ID
//   const order = orders.find(
//     (item) => item.orderID?.toLowerCase() === search.trim().toLowerCase()
//   );

//   // Map orderStatus to the Stepper index (0, 1, or 2)
//   const getActiveStep = (status) => {
//     if (!status) return 0;
//     const s = status.toLowerCase();
//     if (s.includes("delivered")) return 2;
//     if (s.includes("out")) return 1;
//     return 0; // "confirmed"
//   };

//   const activeStep = order ? getActiveStep(order.orderStatus) : 0;

//   return (
//     <Box
//       sx={{
//         minHeight: "100vh",
//         backgroundColor: "#e0f2fe",
//         padding: 4,
//       }}
//     >
//       <Box sx={{ maxWidth: 600, margin: "auto" }}>
//         {/* ================= SECTION 1: POST (Create Order) ================= */}
//         <Paper sx={{ padding: 3, mb: 4 }}>
//           <Typography variant="h5" fontWeight="bold" color="#164e63" gutterBottom>
//             Place New Order (POST)
//           </Typography>

//           <form onSubmit={handleCreateOrder}>
//             <TextField
//               fullWidth
//               required
//               label="Customer Name"
//               value={newOrder.customerName}
//               onChange={(e) =>
//                 setNewOrder({ ...newOrder, customerName: e.target.value })
//               }
//               sx={{ mt: 2 }}
//             />
//             <TextField
//               fullWidth
//               required
//               label="Delivery Location"
//               value={newOrder.deliveryAddress}
//               onChange={(e) =>
//                 setNewOrder({ ...newOrder, deliveryAddress: e.target.value })
//               }
//               sx={{ mt: 2 }}
//             />
//             <TextField
//               fullWidth
//               required
//               label="Contact Number"
//               value={newOrder.phone}
//               onChange={(e) =>
//                 setNewOrder({ ...newOrder, phone: e.target.value })
//               }
//               sx={{ mt: 2 }}
//             />
//             <TextField
//               fullWidth
//               required
//               type="number"
//               label="Price (₹)"
//               value={newOrder.amount}
//               onChange={(e) =>
//                 setNewOrder({ ...newOrder, amount: e.target.value })
//               }
//               sx={{ mt: 2 }}
//             />
//             <TextField
//               fullWidth
//               label="Payment Method (e.g., COD, UPI)"
//               value={newOrder.paymentMode}
//               onChange={(e) =>
//                 setNewOrder({ ...newOrder, paymentMode: e.target.value })
//               }
//               sx={{ mt: 2, mb: 2 }}
//             />
//             <Button type="submit" variant="contained" fullWidth>
//               Submit Order
//             </Button>
//           </form>
//         </Paper>

//         <Divider sx={{ my: 3 }} />

//         {/* ================= SECTION 2: GET (Track Order) ================= */}
//         <Typography variant="h4" fontWeight="bold" color="#164e63">
//           Order Tracking (GET)
//         </Typography>

//         <TextField
//           fullWidth
//           label="Enter Order ID"
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//           sx={{ mt: 2, mb: 3, backgroundColor: "#fff" }}
//         />

//         {order && (
//           <Paper sx={{ padding: 3 }}>
//             <Typography variant="h6" fontWeight="bold">
//               Order Details
//             </Typography>

//             <Typography sx={{ mt: 2 }}>
//               <b>Order ID:</b> {order.orderID}
//             </Typography>

//             {order.orderName && (
//               <Typography sx={{ mt: 2 }}>
//                 <b>Customer:</b> {order.orderName}
//               </Typography>
//             )}

//             <Typography sx={{ mt: 2 }}>
//               <b>Location:</b> {order.orderLoc}
//             </Typography>

//             <Typography sx={{ mt: 2 }}>
//               <b>Status:</b> {order.orderStatus}
//             </Typography>

//             <Typography sx={{ mt: 2 }}>
//               <b>Payment:</b> {order.orderPay}
//             </Typography>

//             {order.orderPrice && (
//               <Typography sx={{ mt: 2 }}>
//                 <b>Price:</b> ₹{order.orderPrice}
//               </Typography>
//             )}

//             <Typography sx={{ mt: 2 }}>
//               <b>Contact:</b> {order.orderContact}
//             </Typography>

//             <Box sx={{ mt: 4 }}>
//               <Stepper activeStep={activeStep} alternativeLabel>
//                 {steps.map((step) => (
//                   <Step key={step}>
//                     <StepLabel>{step}</StepLabel>
//                   </Step>
//                 ))}
//               </Stepper>
//             </Box>
//           </Paper>
//         )}

//         {search && !order && !loading && (
//           <Typography color="error">Order Not Found!</Typography>
//         )}
//       </Box>
//     </Box>
//   );
// }
