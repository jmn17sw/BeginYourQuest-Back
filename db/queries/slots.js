import db from "db/client"



export async function createSlot(slotType, characterId) {
  const sql = `
  insert into slots(slot_type, character_id)
  values ($1, $2)
  returning *;
  `;
  const {rows: [slots] } = await db.query(sql, [slotType, characterId]);
  return slots;
};

export async function getAllSlotsByCharId (characterId) {
  const sql = `
  select * from equip_slots and skill_slots where character_id=$1;`;
  const {rows: slots } = await db.query(sql, [characterId]);
  return slots}

export async function editSlot(id, slotType, characterId) {
  const sql = `UPDATE slots set type=$2, char_id=$3 WHERE id=$1;`;
  const { rows: [slot] } = await db.query(sql,[id, slotType, characterId]);
  return slot;
};

export async function deleteSlot(slots) {
  const sql = `
  delete from slots where id=$1
  returning *;
  `;
  const {rows: [slots] } = await db.query(sql, [id]);
  return slots
}