import db from '#db/client'



export const createClass = async(image, name, description, actionSlotOne, actionSlotTwo, supportSlotOne, supportSlotTwo, passiveSlotOne, characterId, id) => {
  const SQL = `
  INSERT INTO class (image, name, description, action_slot_one, action_slot_two, support_slot_one, support_slot_two, passive_slot_one, character_id, id)
  VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
  RETURNING * 
  `;
  const {rows: [clas] } = await db.query(SQL, [image, name, description, actionSlotOne, actionSlotTwo, supportSlotOne, supportSlotTwo, passiveSlotOne, characterId, id])
  return clas
};

export const getClassByCharacterId = async (characterId) => {
  const sql = `select * from classes where character_id=$1`;
  const {rows: [clas] } = await db.query(sql, [characterId]);
  return clas
};

export const updateClass = async (name, image, description, actionSlotOne, actionSlotTwo, supportSlotOne, supportSlotTwo, passiveSlotOne, characterId, id) => {
  const sql = `update classes set name name=$1, image=$2, description=$3, action_slot_one=$4, action_slot_two=$5, support_slot_one=$6, support_slot_two=$7, passive_slot_one=$8 where character_id=$9 and id=$10 returning *`;
  const {rows: [clas] } = await db.query(sql, [name, image, description, actionSlotOne, actionSlotTwo, supportSlotOne, supportSlotTwo, passiveSlotOne, characterId, id]);
  return clas;
};

export const getClassById = async(id) => {
  const sql = `select * from classes where id=$1`
  const {rows: clas } = await db.query(sql, [id]);
  return clas;
};

export const deleteClass = async (id) => {
  const sql = `delete from classes where id=$1`;
  const {rows: [clas] } = await db.query(sql, [id]);
  return clas
}
