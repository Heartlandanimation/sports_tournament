BEGIN TRANSACTION;

DROP TABLE IF EXISTS users;

CREATE TABLE users (
    user_id SERIAL PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password_hash VARCHAR(200) NOT NULL,
    role VARCHAR(50) NOT NULL,
    first_name VARCHAR(50),
    last_name VARCHAR(50),
    email VARCHAR(100) UNIQUE
    -- registration_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE sport (
    sport_id SERIAL PRIMARY KEY,
    sport_name VARCHAR(50)
);

CREATE TABLE tournament (
    tournament_id SERIAL PRIMARY KEY,
    sport_id INT REFERENCES Sport(sport_id) ON DELETE SET NULL,
    name VARCHAR(100) NOT NULL,
    season VARCHAR(50),
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    number_of_rounds INT,
    organizer_id INT REFERENCES users(user_id) ON DELETE SET NULL,
    entry_fee INT,
    prize_description VARCHAR(100) NOT NULL,
    location VARCHAR(100) NOT NULL
);

CREATE TABLE team (
    team_id SERIAL PRIMARY KEY,
    sport_id INT REFERENCES Sport(sport_id) ON DELETE SET NULL,
    name VARCHAR(100) NOT NULL
);

CREATE TABLE team_member (
    team_id INT REFERENCES Team(team_id) ON DELETE CASCADE,
    user_id INT REFERENCES users(user_id) ON DELETE CASCADE,
    PRIMARY KEY (team_id, user_id)
);

CREATE TABLE Match (
    match_id SERIAL PRIMARY KEY,
    tournament_id INT REFERENCES Tournament(tournament_id) ON DELETE CASCADE,
    match_name VARCHAR(100),
    match_date DATE,
    match_time TIME,
    location VARCHAR(100),
    team_1_id INT REFERENCES Team(team_id) ON DELETE SET NULL,
    team_2_id INT REFERENCES Team(team_id) ON DELETE SET NULL,
    team_1_score INT,
    team_2_score INT,
    winning_team_id INT REFERENCES Team(team_id) ON DELETE SET NULL
);

-- TEAMS
CREATE TABLE Team (
    team_id SERIAL PRIMARY KEY,
    sport_id INT REFERENCES Sport(sport_id) ON DELETE SET NULL,
    team_name VARCHAR(100) NOT NULL
	captain_user_id INTEGER REFERENCES users(user_id)
	accepting_members BOOLEAN DEFAULT TRUE
	ADD CONSTRAINT unique_team_name_per_sport
	UNIQUE (sport_id, name);
	number_of_members INT;
);

--ROLLBACK;
COMMIT TRANSACTION;
