import express from "express";
const router = express.Router();
export default router;

import {  
  getClassById, 
  createClass,
  getClassByCharacterId,
  updateClass,
  getAllClasses  
} from "#db/queries/class";

router
.route("/").get(async (req, res) => {
  const classes = await getAllClasses();
  res.send(classes);
});

router
.param("id", async (req, res, next, id) => {
  const clas = await getClassById(id);
  if(!clas) return res.status(404).send("class not found...");
  req.clas = clas;
  next();
});

router.post(
  "/", 
  requireBody("name,image, description, magic_points, skill_one_id, skill_two_id"),
  async (req, res, next) => {
    try {
      const newClass = await createClass(req.body);
      res.status(201).json(newClass);
    } catch (err) { next(err); }
  }
);

