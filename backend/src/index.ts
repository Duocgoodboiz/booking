import express, { Request, Response } from "express"
import cors from "cors";
import "dotenv/config";
import connecttion from "./config/connnection";
import userRoutes from "./routes/users";
import hotelRoutes from "./routes/hotels"
import bookingRoutes from "./routes/booking"
import commentRoutes from "./routes/comment"
import categoryRoutes from "./routes/category";
import cookieParser from "cookie-parser";
import { v2 as cloudinary } from "cloudinary";
import path from "path";

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEYY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
})

const app = express();
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
}));

app.use(express.static(path.join(__dirname, "../../frontend/dist")));

app.use("/api/users", userRoutes)
app.use("/api/hotels", hotelRoutes);
app.use("/api/booking", bookingRoutes);
app.use("/api/comment", commentRoutes);
app.use("/api/category", categoryRoutes);

app.get("*", (req: Request, res: Response) => {
    res.sendFile(path.join(__dirname, "../../frontend/dist/index.html"));
});

// const port = process.env.PORT as string || 8686;
(async () => {
    try {
        //using mongoose
        await connecttion();

        app.listen(5001, () => {
            console.log("Server listening on localhost:5001")
        })
    } catch (error) {
        console.log("Error connect to Database", error);
    }
})()
