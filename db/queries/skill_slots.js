import db from '#db/client';

export const linkSkillSlotsToSkills = async (SlotTypeId, skillId) => {
  const sql = `
    INSERT INTO slots (skill_slot_id, skill_id)
    VALUES ($1, $2)
    RETURNING *;
  `;
  const { rows: [record] } = await db.query(sql, [SlotTypeId, skillId]);
  return record;
}
  

export const getSkillsBySkillSlotId = async() => {
  const SQL = `
  SELECT slots.name, skills.* FROM skill_slots
  JOIN skill_slots ON slots.id = skill_slots.slot_id
  JOIN skills ON skills.id = skill_slots.skill_id
  WHERE slot_id=$1
  `;

  const {rows: skills } = await db.query(SQL)
  return skills
}

