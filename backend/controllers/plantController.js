import { db } from "../config/db.js";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


// ✅ GET all plants
export const getPlants = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM plants");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ GET plant by ID
export const getPlantById = async (req, res) => {
  try {
    const { id } = req.params;

    const [plants] = await db.query("SELECT * FROM plants WHERE id = ?", [id]);
    if (plants.length === 0) return res.status(404).json({ message: "Not found" });

    const plant = plants[0];

    const [imgs] = await db.query(
      "SELECT image FROM plant_images WHERE plant_id = ?",
      [id]
    );

    res.json({
      ...plant,
      images: imgs.map((x) => x.image),
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};



// ✅ POST add plant
export const addPlant = async (req, res) => {
  try {
    const { name, category, price, main_image } = req.body;

    const [result] = await db.query(
      "INSERT INTO plants (name, category, price, main_image) VALUES (?, ?, ?, ?)",
      [name, category, price, main_image]
    );

    res.status(201).json({
      message: "Plant added successfully",
      plantId: result.insertId,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// ✅ PUT update plant
export const updatePlant = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, category, price, main_image, images } = req.body;

    // ✅ 1) get old images from DB first
    const [oldPlantRows] = await db.query(
      "SELECT main_image FROM plants WHERE id=?",
      [id]
    );

    if (oldPlantRows.length === 0) {
      return res.status(404).json({ message: "Plant not found" });
    }

    const oldMain = oldPlantRows[0].main_image;

    const [oldExtraRows] = await db.query(
      "SELECT image FROM plant_images WHERE plant_id=?",
      [id]
    );

    const oldExtras = oldExtraRows.map((x) => x.image);

    // ✅ 2) update plant data
    const [result] = await db.query(
      "UPDATE plants SET name=?, category=?, price=?, main_image=? WHERE id=?",
      [name, category, price, main_image, id]
    );

    // ✅ 3) delete old main file if changed
    if (oldMain && main_image && oldMain !== main_image) {
      const fullPath = path.join(__dirname, "..", oldMain);
      fs.unlink(fullPath, (err) => {
        if (err) console.log("Main image delete error:", err.message);
      });
    }

    // ✅ 4) replace optional images
    if (Array.isArray(images)) {
      // delete old DB rows
      await db.query("DELETE FROM plant_images WHERE plant_id=?", [id]);

      // insert new rows
      for (const img of images) {
        if (img && img.trim() !== "") {
          await db.query(
            "INSERT INTO plant_images (plant_id, image) VALUES (?, ?)",
            [id, img]
          );
        }
      }

      // ✅ delete old optional image files that are removed
      const newSet = new Set(images);
      oldExtras.forEach((oldImg) => {
        if (!newSet.has(oldImg)) {
          const fullPath = path.join(__dirname, "..", oldImg);
          fs.unlink(fullPath, (err) => {
            if (err) console.log("Extra image delete error:", err.message);
          });
        }
      });
    }

    res.json({ message: "Plant updated successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};



// ✅ DELETE plant
export const deletePlant = async (req, res) => {
  try {
    const { id } = req.params;

    // ✅ 1) Get plant main image
    const [plantRows] = await db.query("SELECT main_image FROM plants WHERE id=?", [id]);

    if (plantRows.length === 0) {
      return res.status(404).json({ message: "Plant not found" });
    }

    const mainImage = plantRows[0].main_image;

    // ✅ 2) Get extra images
    const [imgRows] = await db.query(
      "SELECT image FROM plant_images WHERE plant_id=?",
      [id]
    );

    const extraImages = imgRows.map((x) => x.image);

    // ✅ 3) Delete plant (this will also delete plant_images rows)
    await db.query("DELETE FROM plants WHERE id=?", [id]);

    // ✅ 4) Delete files from uploads folder
    const allImages = [mainImage, ...extraImages];

    allImages.forEach((imgPath) => {
      if (!imgPath) return;

      // imgPath = "/uploads/123.jpg"
      const fullPath = path.join(__dirname, "..", imgPath);

      fs.unlink(fullPath, (err) => {
        if (err) console.log("File delete error:", err.message);
      });
    });

    res.json({ message: "Plant and images deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const addPlantImages = async (req, res) => {
  try {
    const { id } = req.params;
    const { images } = req.body; // array

    if (!images || images.length === 0) {
      return res.json({ message: "No optional images" });
    }

    for (const img of images) {
      await db.query(
        "INSERT INTO plant_images (plant_id, image) VALUES (?, ?)",
        [id, img]
      );
    }

    res.json({ message: "Optional images saved" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

