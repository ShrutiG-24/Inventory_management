const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const inventoryRoutes = require("./routes/inventoryroutes");

const app = express();

/* Middleware */
app.use(cors());
app.use(express.json());

/* MongoDB Atlas Connection */
mongoose
  .connect(
    "mongodb+srv://gaikwadshruti458_db_user:UmPqXXFP2tVylU7i@clustershruti.rjryc8r.mongodb.net/inventoryDB?retryWrites=true&w=majority"
  )
  .then(() => console.log("✅ MongoDB Atlas Connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

/* Routes */
app.use("/api/inventory", inventoryRoutes);

/* Server Start */
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
