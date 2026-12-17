import axios from 'axios';
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Box, TextField, Button, Typography } from '@mui/material';

const E_commerce = () => {
  const [pd, setpd] = useState({ pid: "", pname: "", pprice: "" });
  const navigate = useNavigate();

  const handlechange = (e) => {
    setpd({ ...pd, [e.target.name]: e.target.value });
  };

  const add = (e) => {
    e.preventDefault();
    axios.post("http://localhost:5000/add_product", pd)
      .then((res) => {
        console.log("Product added:", res.data);
        setpd({ pid: "", pname: "", pprice: "" });
        navigate("/products");
      })
      .catch((err) => console.log(err));
  };

  return (
    <Box sx={{ width: 300, margin: "50px auto", textAlign: "center" }}>
      <Typography variant="h5" gutterBottom>
        E-commerce
      </Typography>

      <form onSubmit={add}>
        <TextField label="Product ID" name="pid" value={pd.pid} onChange={handlechange} fullWidth margin="normal" required/>
        <TextField label="Product Name" name="pname" value={pd.pname} onChange={handlechange} fullWidth margin="normal" required/>
        <TextField label="Product Price" name="pprice" type="number" value={pd.pprice} onChange={handlechange} fullWidth margin="normal" required/>
        <Button type="submit" variant="contained" fullWidth sx={{ mt: 2, mb: 1 }}>ADD</Button>
        <Button component={Link} to="/products" variant="outlined" fullWidth>Show Products</Button>
      </form>
    </Box>
  );
};

export default E_commerce;
