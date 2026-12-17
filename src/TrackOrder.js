import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Box,
  Typography,
  Paper,
  Stepper,
  Step,
  StepLabel,
  Button,
  Chip
} from '@mui/material';

const TrackOrder = () => {
  const { pid } = useParams(); 
  const [product, setProduct] = useState(null);
  const [activeStep, setActiveStep] = useState(1); 

  const steps = ['Order Confirmed', 'In Transit', 'Out for Delivery', 'Delivered'];

  useEffect(() => {
    axios.get(`http://localhost:5000/add_product/${pid}`)
      .then((res) => setProduct(res.data))
      .catch((err) => console.log(err));
  }, [pid]);

  return (
    <Box sx={{ width: 600, margin: "50px auto", textAlign: "center" }}>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h5" gutterBottom>
          Track Your Order
        </Typography>
        <Chip label={`Tracking ID: #${pid}`} color="primary" sx={{ mb: 2 }} />
        {product && (
          <Box sx={{ mb: 4 }}>
            <Typography variant="h6">{product.pname}</Typography>
            <Typography color="text.secondary">Price: ₹{product.pprice}</Typography>
          </Box>
        )}
        <Stepper activeStep={activeStep} alternativeLabel sx={{ mb: 4 }}>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>
        <Box sx={{ mb: 3 }}>
          <Button variant="outlined" size="small" disabled={activeStep >= steps.length - 1} onClick={() => setActiveStep((prev) => prev + 1)}>
            Update Status (Next Step)
          </Button>
        </Box>
        <Button component={Link} to="/products" variant="contained">
          Back to Products
        </Button>
      </Paper>
    </Box>
  );
};

export default TrackOrder;
