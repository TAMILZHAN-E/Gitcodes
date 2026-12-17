import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Box,
  Typography,
  Button,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper
} from '@mui/material';

const Productshow = () => {
  const [products, setProducts] = useState([]);
  const [editId, setEditId] = useState();
  const [editData, setEditData] = useState({ pname: "", pprice: "" });

  const getProducts = () => {
    axios.get("http://localhost:5000/add_product")
      .then((res) => setProducts(res.data))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    getProducts();
  }, []);
  const handleDelete = (pid) => {
    axios.delete(`http://localhost:5000/add_product/${pid}`)
      .then(() => {
        getProducts(); 
      })
      .catch((err) => console.log(err));
  };
  const handleEditClick = (item) => {
    setEditId(item.pid);
    setEditData({ pname: item.pname, pprice: item.pprice });
  };
  const handleSave = (pid) => {
    axios.put(`http://localhost:5000/add_product/${pid}`, editData)
      .then(() => {
        setEditId(null); 
        getProducts();   
      })
      .catch((err) => console.log(err));
  };

  return (
    <Box sx={{ width: 800, margin: "50px auto", textAlign: "center" }}>
      <Typography variant="h5" gutterBottom>
        Added Products
      </Typography>

      <TableContainer component={Paper} sx={{ mb: 3 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell><b>Product ID</b></TableCell>
              <TableCell><b>Product Name</b></TableCell>
              <TableCell><b>Product Price</b></TableCell>
              <TableCell align="center"><b>Actions</b></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {products.map((item) => (
              <TableRow key={item.pid}>
                <TableCell>{item.pid}</TableCell>
                <TableCell>
                  {editId === item.pid ? (
                    <TextField size="small" value={editData.pname} onChange={(e) => setEditData({ ...editData, pname: e.target.value })}/>) : (item.pname)}
                </TableCell>
                <TableCell>
                  {editId === item.pid ? (
                    <TextField size="small" type="number" value={editData.pprice} onChange={(e) => setEditData({ ...editData, pprice: e.target.value })}/>) : (`₹${item.pprice}`)}
                </TableCell>
                <TableCell align="center">
                  {editId === item.pid ? (
                    <Button variant="contained" color="success" size="small" onClick={() => handleSave(item.pid)} sx={{ mr: 1 }}>
                      Save
                    </Button>
                  ) : (
                    <Button variant="outlined" size="small" onClick={() => handleEditClick(item)} sx={{ mr: 1 }}>
                      Update
                    </Button>
                  )}
                  <Button variant="outlined" color="error" size="small" onClick={() => handleDelete(item.pid)} sx={{ mr: 1 }}>
                    Delete
                  </Button>
                  <Button component={Link} to={`/track/${item.pid}`} variant="contained" color="primary" size="small">
                    Order
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Button component={Link} to="/" variant="contained">
        Add Another Product
      </Button>
    </Box>
  );
};

export default Productshow;
