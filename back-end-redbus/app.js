const express = require("express");
const app = express();
const mongoose = require("mongoose");
const cors = require("cors");

mongoose.pluralize(null);
app.use(express.json());
app.use(cors());

// Routes
const busRoutes = require("./routes/bus");
const bookingRoutes = require("./routes/booking");
const customerRoutes = require("./routes/customer");
const routeRoutes = require("./routes/route");
const bookingHireRoutes = require("./routes/bookinghire");
const busServiceRoutes = require("./routes/busservice");

app.use(busRoutes);
app.use(bookingRoutes);
app.use(customerRoutes);
app.use(routeRoutes);
app.use(bookingHireRoutes);
app.use(busServiceRoutes);

// MongoDB connection
const connect = () => {
  const db = mongoose.connection;

  db.on("error", (error) => {
    console.error("MongoDB connection error:", error);
  });

  db.once("open", () => {
    console.log("MongoDB connection established.");
  });

  return mongoose.connect(
    "mongodb+srv://redbus_db_user_1:umJkhSujb8dZoc2a@redbuscnstructweek.bujg6.mongodb.net/redbus?retryWrites=true&w=majority",
    {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    }
  );
};

// Start server
const port = process.env.PORT || 3020;
let host = process.env.HOST;

const start = async () => {
  try {
    await connect();
    console.log("Database connected");
    app.listen(port, host, () => console.log(`Server running on port ${port}`));
  } catch (err) {
    console.error("Error starting server:", err);
  }
};

start();
