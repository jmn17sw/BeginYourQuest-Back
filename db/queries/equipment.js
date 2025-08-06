import db from "db/client"

export async function createEquipment(name, type, attack, defense, speed, magic, resilience, ability, description, characterId){
const SQL = `
insert into equipment (name, type, attack, defense, speed, magic, resilience, ability, description, character_id)
values ($1, $2, $3, $4, $5, $^, $7, $8, $9, $10)
returning *;
`;
const {rows: [equipment]} = db.query(SQL, [name, type, attack, defense, speed, magic, resilience, ability, description, characterId]);
  return equipment;
}

export async function getEquipmentByEquipmentId(equipmentId) {
  const SQL = `
  select * from equipment where id=$1
  `;
  const {rows: equipment} = await db.query(SQL, [equipmentId]);
  return equipment;
}

export const getAllEquipmentByCharacterId = async (characterId) => {
  const sql = `select * from equipment where character_id=$1`;
  const {rows: [character]} = await db.query(sql, [characterId]);
  return character;
};

export async function updateEquipment(name, attack, defense, speed, magic, resilience, ability, description, characterId, id) {
  const SQL = `
  update equipment set name=$1, attack=$2, attack=$3, defense=$4, speed=$5, magic=$6, resilience=$7, ability=$8, description=$9 where character_id=$10 and id=$11 returning *`;
  
  const {rows: equipment} = await db.query(SQL, [name, attack, defense, speed, magic, resilience, ability, description, characterId, id]);
  return equipment
};

export const removeEquipment = async (id) => {
  const sql = `
  delete from equipment
  where id=$1
  returning *;
  `;
  const {rows: [equipment] } = await db.query(sql, [id]);
  return equipment; 
};

