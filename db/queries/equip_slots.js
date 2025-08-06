import db from "#db/client";


export const linkEquipSlotsToEquipment = async (SlotTypeId, equipmentId) => {
  const sql = `
    INSERT INTO slots (equip_slot_id, equipment_id)
    VALUES ($1, $2)
    RETURNING *;
  `;
  const { rows: [record] } = await db.query(sql, [SlotTypeId, equipmentId]);
  return record;
};

export const getEquipmentBySlotId = async() => {
  const SQL = `
  SELECT slots.name, equipment.* FROM equip_slots
  JOIN equip_slots ON slots.id = equip_slots.slots_id
  JOIN equipment ON equipment.id = equip_slots.equipment_id
  WHERE slot_id=$1
  `;
  const {rows: equipment } = await db.query(SQL)
  return equipment
};