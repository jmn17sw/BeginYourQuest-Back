DROP TABLE IF EXISTS sessions_characters;
DROP TABLE IF EXISTS sessions;
DROP TABLE IF EXISTS characters_skills;
DROP TABLE IF EXISTS skills;
DROP TABLE IF EXISTS characters;
DROP TABLE IF EXISTS users;
DROP TABLE IF EXISTS equipment;
DROP TABLE IF EXISTS slots;
DROP TABLE IF EXISTS skill_slots;
DROP TABLE IF EXISTS equip_slots;


CREATE TABLE equip_slots (
  id serial PRIMARY KEY,
  equip_slot_id int NOT NULL,
  equipment_id int NOT NULL REFERENCES equipment(id) on delete cascade
);

CREATE TABLE skill_slots (
  id serial PRIMARY KEY,
  skill_slot_id int NOT NULL,
  skill_id int NOT NULL REFERENCES skills(id) on delete cascade 
);

CREATE TABLE slots (
  id serial PRIMARY KEY,
  type varchar NOT NULL,
  character_id interger NOT NULL REFERENCES characters(id) on delete cascade
);

CREATE TABLE equipment (
  id serial PRIMARY KEY,
  attack_stat integer,
  defense_stat integer,
  speed_stat integer,
  magic_stat integer,
  resilience integer,
  ability varchar,
  description text,
  slot_type varchar NOT NULL REFERENCES slots(type) on delete cascade,
);

CREATE TABLE users ( 
  id serial PRIMARY KEY,
  username text NOT NULL UNIQUE,
  password text NOT NULL
);

CREATE TABLE characters (
  id serial PRIMARY KEY,
  name text NOT NULL,
  class text NOT NULL,
  attack_stat integer NOT NULL,
  health_stat integer NOT NULL,
  defense_stat integer NOT NULL,
  speed_stat integer NOT NULL,
  magic_stat integer NOT NULL,
  resilience_stat integer NOT NULL,

  equipment_slots text REFERENCES equip_slots(id) on delete cascade,
  skill_slots text REFERENCES skill_slots(id) on delete cascade,
  user_id integer NOT NULL REFERENCES users(id) on delete cascade,
  UNIQUE(name,class,attack_stat,health_stat,user_id)
);

CREATE TABLE skills (
  id serial PRIMARY KEY,
  name text NOT NULL UNIQUE,
  magic_points integer NOT NULL,
  damage integer NOT NULL,
  description text NOT NULL,
  slot_type varchar NOT NULL REFERENCES slots(type) ON DELETE CASCADE,

);

CREATE TABLE sessions (
  id serial PRIMARY KEY,
  dm_id integer NOT NULL REFERENCES users(id) on delete cascade,
  name text UNIQUE NOT NULL,
  date date NOT NULL
);

CREATE TABLE sessions_characters (
  id serial PRIMARY KEY,
  session_id integer NOT NULL REFERENCES sessions(id) on delete cascade, 
  character_id integer UNIQUE NOT NULL REFERENCES characters(id) on delete cascade 
);

