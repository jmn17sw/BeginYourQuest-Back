import express from "express";
const router = express.Router();
import {
  getAllEquipment,
  getEquipmentById,
  createEquipment,
  updateEquipment,
  getEquipmentByCharacterId,
} from "#db/queries/equipment.js"
import requireBody from "#middleware/requireBody.js"
import requireChar from "../middleware/requireChar.js"

router.use(requireChar);

router.get("/", async (req, res) => {
  const equipment = await getAllEquipmentByCharacterId(req.character.id);
  res.status(200).send(equipment)
})

router
.get("/:id", async (req, res) => {
  const {id} = req.params;
  const equipment = await getEquipmentByCharacterId(id);
  if(!equipment) res.status(400).send("Empty");
  if(equipment.character_id !== req.character.id) res.status(400).send("Empty")
  res.status(200).send(equipment)
})

router.
post()
