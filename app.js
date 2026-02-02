const express = require("express");
const app = express();
const mongoose = require("mongoose");

// Middlewares
const cors = require("cors");
const morgan = require("morgan");
const dotenv = require("dotenv");

// Routers
const userRouter = require("./routers/userRouter");
const categoryRouter = require("./routers/categoryRouter");
const productRouter = require("./routers/productRouter");
const profileRouter = require("./routers/profileRouter");
const cartRouter = require("./routers/cartRouter");
const couponRouter = require("./routers/couponRouter");
const orderRouter = require("./routers/orderRouter");
const transactionRouter = require("./routers/transactionRouter");

dotenv.config();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
}

app.get("/", (req, res) => {
  res.send("Welcome to nearbuy API");
});
app.use("/api/user", userRouter);
app.use("/api/category", categoryRouter);
app.use("/api/product", productRouter);
app.use("/api/profile", profileRouter);
app.use("/api/cart", cartRouter);

app.use("/api/coupon", couponRouter);
app.use("/api/order", orderRouter);
app.use("/api/transaction", transactionRouter);

if (process.env.NODE_ENV === "development") {
  mongoose
    .connect(process.env.LOCAL_DB_URL)
    .then(() => {
      console.log("Connected to DB");
    })
    .catch((err) => console.log(err));
}

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Server started at http://localhost:${port}`);
});
