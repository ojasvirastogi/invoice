import express from "express"
import mongoose from "mongoose"
const app = express();
const PORT = 5000;

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb+srv://nooneproject4:admin123@cluster0.kbhsefn.mongodb.net/invoiceDb")
    console.log(" MongoDB Connected");
    
  } catch (error) {
    console.error("❌ Database connection failed:", error.message);
    process.exit(1);
  }
};

connectDB();
app.get("/", (req, res) => {
  res.send("Server is running ");
});


app.listen(5000, () => {
  console.log(`Server running on port ${PORT}`);
});