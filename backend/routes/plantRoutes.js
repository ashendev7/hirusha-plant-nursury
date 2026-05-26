import express from "express";
import {
  getPlants,
  getPlantById,
  addPlant,
  updatePlant,
  deletePlant,
  addPlantImages
} from "../controllers/plantController.js";


const router = express.Router();

router.get("/", getPlants);
router.get("/:id", getPlantById);
router.post("/", addPlant);
router.put("/:id", updatePlant);
router.delete("/:id", deletePlant);
router.post("/:id/images", addPlantImages);


export default router;
