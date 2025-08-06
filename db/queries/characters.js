import db from "#db/client";

export const createCharacter = async (name,clas,attack,health,equipmentSlots,skillSlots,userId) => {
  const sql = `insert into characters (name,class,attack_stat,health_stat,equipment_slots,skill_slots,user_id)
  values ($1,$2,$3,$4,$5,$6,$7)
  returning *`;
  const {rows: [character]} = await db.query(sql, [name,clas,attack,health,equipmentSlots,skillSlots,userId]);
  return character;
};

export const getAllCharactersByUserId = async (userId) => {
  const sql = `select * from characters where user_id=$1`;
  const {rows: characters} = await db.query(sql,[userId]);
  return characters;
};

export const getCharacterByCharacterId = async (characterId) => {
  const sql = `select * from characters where id=$1`;
  const {rows: [character]} = await db.query(sql, [characterId]);
  return character;
};

export const updateCharacter = async (name,clas,attack,health,equipmentSlots,skillSlots,userId,id) => {
  const sql = `update characters set name=$1, class=$2, attack_stat=$3, health_stat=$4, equipment_slots=$5, skill_slots=$6 where user_id=$7 and id=$8 returning *`;
  const {rows: [character]} = await db.query(sql,[name,clas,attack,health,equipmentSlots, skillSlots,userId,id]);
  return character;
};