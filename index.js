import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import morgan from "morgan";
import authRoutes from "./routes/authRoutes.js";
import countryRoutes from "./routes/coountryRoutes.js";
import stateRoutes from "./routes/stateRoutes.js";
import districtRoutes from "./routes/district.js";
import RsaRoutes from "./routes/rsa.js";
import cookieParser from "cookie-parser";

dotenv.config();
connectDB();

const app = express();
app.use(morgan("dev"));

app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  }),
);

app.use(express.json());
app.use(cookieParser());

app.use("/api/public-key", RsaRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/country", countryRoutes);
app.use("/api/state", stateRoutes);
app.use("/api/district", districtRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
