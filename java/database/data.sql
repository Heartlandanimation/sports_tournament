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

INSERT INTO users (username, password_hash, role, first_name, last_name, email)
VALUES
('Cain',   '$2a$08$UkVvwpULis18S19S5pZFn.YHPZt3oaqHZnDwqbCW9pft6uFtkXKDC', 'ROLE_ADMIN',   'Cain',   'Doe',   'cain@example.com'),
('Nahom',  '$2a$08$UkVvwpULis18S19S5pZFn.YHPZt3oaqHZnDwqbCW9pft6uFtkXKDC', 'ROLE_ADMIN',   'Nahom',  'Doe',   'nahom@example.com'),
('Thomas', '$2a$08$UkVvwpULis18S19S5pZFn.YHPZt3oaqHZnDwqbCW9pft6uFtkXKDC', 'ROLE_CAPTAIN', 'Thomas', 'Smith', 'thomas@example.com'),
('Kamal',  '$2a$08$UkVvwpULis18S19S5pZFn.YHPZt3oaqHZnDwqbCW9pft6uFtkXKDC', 'ROLE_PLAYER',  'Kamal',  'Smith', 'kamal@example.com'),
('Clara',  '$2a$08$UkVvwpULis18S19S5pZFn.YHPZt3oaqHZnDwqbCW9pft6uFtkXKDC', 'ROLE_PLAYER',  'Clara',  'Doe',   'clara@example.com');


-- Inserting into the tournament table with Chicago-themed locations
INSERT INTO tournament (
    sport_id, name, season, start_date, end_date, number_of_rounds, entry_fee, prize_description, location, organizer_id
) VALUES (
    1, 'Spring Soccer Cup 2025', 'Spring 2025', '2025-04-01', '2025-05-15', 4, 50, 'Trophy + Medals', 'Grant Park Stadium', 1
);

INSERT INTO tournament (
    sport_id, name, season, start_date, end_date, number_of_rounds, entry_fee, prize_description, location, organizer_id
) VALUES (
    2, 'Summer Baseball Classic', 'Summer 2025', '2025-06-01', '2025-07-15', 5, 100, 'Gold Bat', 'Wrigley Field', 1
);

INSERT INTO tournament (
    sport_id, name, season, start_date, end_date, number_of_rounds, entry_fee, prize_description, location, organizer_id
) VALUES (
    3, 'Pickleball Showdown', 'Fall 2025', '2025-09-10', '2025-09-30', 3, 25, 'Custom Paddles', 'Lincoln Park Rec Center', 1
);

INSERT INTO tournament (
    sport_id, name, season, start_date, end_date, number_of_rounds, entry_fee, prize_description, location, organizer_id
) VALUES (
    4, 'Grandmaster Open', 'Fall 2025', '2025-10-01', '2025-10-20', 6, 75, 'Cash Prize $500', 'Chicago Public Library Hall', 1
);

INSERT INTO tournament (
    sport_id, name, season, start_date, end_date, number_of_rounds, entry_fee, prize_description, location, organizer_id
) VALUES (
    5, 'Mario Kart Mania', 'Winter 2025', '2025-12-01', '2025-12-15', 4, 10, 'Nintendo Gift Card', 'Navy Pier Esports Arena', 1
);



-- TEAMS (Chicago-themed, smaller set, using existing users only)
INSERT INTO team (sport_id, team_name, user_id, accepting_members, number_of_members)
VALUES
(1, 'Lincoln Park Strikers', 3, TRUE, 7),      -- Thomas as captain
(1, 'Hyde Park United', 4, FALSE, 20),         -- Kamal as captain
(1, 'River North Rovers', 5, TRUE, 8),         -- Clara as captain
(2, 'Wicker Park Sluggers', 3, TRUE, 4),       -- Thomas as captain
(2, 'South Loop Swingers', 4, TRUE, 5),        -- Kamal as captain
(3, 'Bucktown Pickle Pros', 5, TRUE, 6),       -- Clara as captain
(3, 'Logan Square Aces', 3, FALSE, 10),        -- Thomas as captain
(4, 'Gold Coast Chessmasters', 4, TRUE, 2),    -- Kamal as captain
(5, 'Lincoln Square Racers', 5, TRUE, 4);      -- Clara as captain



COMMIT TRANSACTION;
