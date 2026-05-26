// import express from "express";
// import multer from "multer";
// import path from "path";
// import { fileURLToPath } from "url";

// const router = express.Router();

// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

// // ✅ Save inside FRONTEND public/images
// const storage = multer.diskStorage({
//   destination(req, file, cb) {
//     cb(null, path.join(__dirname, "../../frontend/public/images"));
//   },
//   filename(req, file, cb) {
//     cb(null, Date.now() + path.extname(file.originalname));
//   },
// });

// const upload = multer({ storage });

// router.post("/", upload.single("image"), (req, res) => {
//   res.json({
//     message: "Image uploaded successfully",
//     imagePath: `/images/${req.file.filename}`, // ✅ this will save in DB
//   });
// });

// export default router;



import express from "express";
import multer from "multer";
import path from "path";

const router = express.Router();

// ✅ Save inside BACKEND uploads folder
const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, "uploads/");
  },
  filename(req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

router.post("/", upload.single("image"), (req, res) => {
  res.json({
    message: "Image uploaded successfully",
    imagePath: `/uploads/${req.file.filename}`, // ✅ save this in DB
  });
});

export default router;
