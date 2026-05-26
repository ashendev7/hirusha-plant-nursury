// import express from "express";
// import cors from "cors";
// import dotenv from "dotenv";
// import plantRoutes from "./routes/plantRoutes.js";
// import uploadRoutes from "./routes/uploadRoutes.js";

// dotenv.config();

// const app = express();

// // Middlewares
// app.use(cors());
// app.use(express.json());

// // Routes
// app.use("/api/plants", plantRoutes);
// app.use("/api/upload", uploadRoutes);

// // Start server
// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => {
//   console.log(`✅ Server running on port ${PORT}`);
// });


import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

import plantRoutes from "./routes/plantRoutes.js";
import uploadRoutes from "./routes/uploadRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// ✅ fix __dirname for ES module
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ✅ serve uploads folder
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// routes
app.use("/api/plants", plantRoutes);
app.use("/api/upload", uploadRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on ${PORT}`));
