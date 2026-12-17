import React from 'react';
import './Dashboard.css';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';

function Dashboard() {
  return (
    <div className="layout">

      {/* Sidebar */}
      <div className="sidebar">

        <h2>My Store.</h2>

        <p className="menu-title">MENU</p>

        <div className="menu-item active">
          Dashboard
        </div>

        <div className="menu-item">
          Products
        </div>

        <div className="sidebar-bottom">
          <p>Admin Panel</p>
          <h3>Welcome Admin!</h3>
        </div>

      </div>

      {/* Main Content */}
      <div className="main-content">

        {/* Navbar */}
        <div className="navbar">

          <div>
            <h2>Dashboard</h2>
            <p>Manage your store</p>
          </div>

          <div className="admin">
            <span>👤</span>
            <div>
              <h4>Admin</h4>
              <p>Administrator</p>
            </div>
          </div>

        </div>

        {/* Welcome */}
        <div className="welcome">
          <h1>E-Commerce Overview</h1>
          <p>Welcome to your store dashboard.</p>
        </div>

        {/* Statistics */}
        <div className="cards">

          <Card className="mui-card">
            <CardContent>

              <Typography variant="body1" color="text.secondary">
                Total Products
              </Typography>

              <Typography variant="h3" className="card-number">
                1
              </Typography>

              <Typography variant="body2" color="text.secondary">
                Available Products
              </Typography>

            </CardContent>
          </Card>

          <Card className="mui-card">
            <CardContent>

              <Typography variant="body1" color="text.secondary">
                Total Orders
              </Typography>

              <Typography variant="h3" className="card-number">
                25
              </Typography>

              <Typography variant="body2" color="text.secondary">
                Orders Received
              </Typography>

            </CardContent>
          </Card>

        </div>

        {/* Product Details */}
        <div className="product-section">

          <div className="section-heading">
            <h2>Product Details</h2>
            <p>Available product information</p>
          </div>

          <Card className="product-card">

            <div className="product-image">

              <img
                src="https://dellstatic.luroconnect.com/media/catalog/product/l/a/laptop-dell-ds14270-row-beige-gallery-5-dl11i20c-large_1__1.png"
                alt="Laptop"
              />

            </div>

            <CardContent className="product-info">

              <Chip
                label="Electronics"
                size="small"
                color="secondary"
              />

              <Typography variant="h5">
                Laptop
              </Typography>

              <Typography variant="h4" color="primary">
                ₹58,499
              </Typography>

              <div className="product-details">

                <Typography variant="body1">
                  Category: Electronics
                </Typography>

                <Typography variant="body1">
                  Status:
                  <span className="available"> Available</span>
                </Typography>

              </div>

              <Button variant="contained" color="secondary">
                View Product
              </Button>

            </CardContent>

          </Card>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;