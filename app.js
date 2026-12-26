import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import cors from "cors";
import productRoutes from "./routes/productRoutes.js";
import reviewRoutes from "./routes/reviewRoutes.js";

dotenv.config();

const app = express();

//frontend route (path)
app.use(cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
}));

// Middleware
app.use(express.json());

//Product api
app.use("/product", productRoutes);

//Review api
app.use("/review", reviewRoutes);

// connect MongoDB
connectDB();

// Root MongoDB
app.get("/", (req, res) => {
    res.send("Server is running");
});

//PORT
const PORT = process.env.PORT || 4000;

//Start server
app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is running on port ${PORT}`);
});

export default app;