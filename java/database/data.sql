BEGIN TRANSACTION;

-- the password for both users is "password"
INSERT INTO users (username,password_hash,role) VALUES ('user','$2a$08$UkVvwpULis18S19S5pZFn.YHPZt3oaqHZnDwqbCW9pft6uFtkXKDC','ROLE_USER');
INSERT INTO users (username,password_hash,role) VALUES ('admin','$2a$08$UkVvwpULis18S19S5pZFn.YHPZt3oaqHZnDwqbCW9pft6uFtkXKDC','ROLE_ADMIN');

--Inserting into sports:
INSERT INTO sport (sport_name) VALUES ('Soccer') RETURNING sport_id;
INSERT INTO sport (sport_name) VALUES ('Baseball') RETURNING sport_id;
INSERT INTO sport (sport_name) VALUES ('PickleBall') RETURNING sport_id;
INSERT INTO sport (sport_name) VALUES ('Chess') RETURNING sport_id;
INSERT INTO sport (sport_name) VALUES ('Esport Mario Kart') RETURNING sport_id;
INSERT INTO sport (sport_name) VALUES ('Esport Pokemon Unite') RETURNING sport_id;


COMMIT TRANSACTION;
