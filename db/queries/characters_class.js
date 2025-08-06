import db from "#db/client";

export const linkCharacterToClass = async (characterId, classId) => {
  const sql = `
  insert into character_class (character_id, class_id)
  values ($1, $2)
  returning *;
  `;
  const { rows: [record] } = await db.query(sql, [characterId, classId])
  return record;
}

export const selectClassByCharacterId = async() => {
  const SQL = `
  SELECT characters.name, class.* FROM classes
  JOIN character_class ON characters.id = character_class.character_id
  JOIN classes ON classes.id = characters_classes.class_id
  where character_id=$1;
  `;
  const { rows: clas } = await db.query(SQL)
  return clas
};
