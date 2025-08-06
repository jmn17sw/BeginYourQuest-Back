import db from "#db/client"

export const linkCharacterToSlots = async ( characterId, slotId) => {
  const sql = `
  insert into characters_slots (character_id, slot_id)
  values ($1, $2)
  returning *;
  `;
  const { rows: [record] } = await db.query(sql, [characterId, slotId]);
  return record;
};

export const getSlotsByCharacterId = async (id) => {
  const sql = ` 
  select characters.name, slots.* from slots
  join character_slots on characters.id = character_slots.character_id
  join slots on slots.id = character_slots.slot_id
  where character_id=$1;
  `;
  const {rows: slots} = await db.query(sql, [id]);
  return slots
}