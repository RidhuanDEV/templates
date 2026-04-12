'use strict';

// --- Import Core Modules ---
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import path from "path";
import { fileURLToPath } from "url";

// --- Import Database & Routes ---
import db from "./config/database.js"; // Dipakai di baris 37
import UserRoute from "./routes/UserRoute.js";
import AuthRoute from "./routes/AuthRoute.js";

// --- Import Global Error Handler ---
import globalErrorHandler from "./middleware/ErrorMiddleware.js";
import ApiError from "./utils/ApiError.js";

// Konfigurasi Environment & Path
dotenv.config();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// --- 1. SECURITY & PARSER MIDDLEWARES ---

// Helmet untuk keamanan HTTP Header
app.use(helmet({ crossOriginResourcePolicy: false }));

// CORS dengan Credentials untuk Cookie JWT
app.use(cors({
    credentials: true,
    origin: 'http://localhost:3000' // Sesuaikan dengan domain React Anda
}));

app.use(cookieParser()); // Untuk membaca cookie refreshtoken
app.use(express.json()); // Untuk membaca body JSON
app.use(express.static(path.join(__dirname, "public"))); // Akses folder images

// --- 2. DATABASE AUTHENTICATION ---
// Di sini kita memanggil 'db' agar tidak muncul error "defined but never used"
(async () => {
    try {
        await db.authenticate();
        //console.info('✅ Database Connection: Established successfully.');

        // Sync hanya jika diperlukan saat development
        // await db.sync();
    } catch (error) {
      throw error.message;
        //console.error('❌ Database Connection: Failed!', error);
    }
})();

// --- 3. ROUTES ---
app.use(AuthRoute);
app.use(UserRoute);

// --- 4. GLOBAL ERROR HANDLING ---

// Jika user mengakses route yang tidak ada
app.all('*', (req, res, next) => {
    next(new ApiError(404, `Endpoint ${req.originalUrl} tidak ditemukan di server ini!`));
});

// Middleware penangkap semua error (wajib di paling bawah)
app.use(globalErrorHandler);

// --- 5. START SERVER ---
app.listen(PORT, () => {
    //console.info(`🚀 Server up and running on: http://localhost:${PORT}`);
});
