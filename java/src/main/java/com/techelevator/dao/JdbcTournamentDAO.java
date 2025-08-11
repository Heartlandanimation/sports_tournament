package com.techelevator.dao;

import com.techelevator.exception.DaoException;
import com.techelevator.model.Tournament;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.jdbc.CannotGetJdbcConnectionException;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.support.rowset.SqlRowSet;
import org.springframework.stereotype.Component;

import javax.sql.DataSource;
import java.security.Principal;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Component
public class JdbcTournamentDAO implements TournamentDao {

    private JdbcTemplate template;

    private JdbcTemplate jdbcTemplate;

    @Autowired
    public JdbcTournamentDAO(DataSource dataSource) {
        this.jdbcTemplate = new JdbcTemplate(dataSource);
    }

    @Override
    public List<Tournament> getAllTournament() {
        List<Tournament> tournaments = new ArrayList<>();

        String sql = "SELECT * FROM tournament;";
        SqlRowSet results = jdbcTemplate.queryForRowSet(sql);
        while (results.next()) {
            tournaments.add(mapRowToTournament(results));
        }

        return tournaments;
    }

    @Override
    public Tournament createTournament(Tournament tournament, Principal principal) {
        String sql = """
    INSERT INTO tournament (sport_id, name, season, start_date, end_date,
    number_of_rounds, organizer_id, entry_fee, prize_description, location)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    RETURNING tournament_id
""";

        Integer tournamentId = jdbcTemplate.queryForObject(
                sql,
                Integer.class,
                tournament.getSportId(),
                tournament.getName(),
                tournament.getSeason(),
                tournament.getStartDate(),
                tournament.getEndDate(),
                tournament.getNumberOfRounds(),
                null, // organizer_id placeholder for now
                tournament.getEntryFee(),
                tournament.getPrizeDescription(),
                tournament.getLocation()
        );

            tournament.setTournamentId(tournamentId);

        return tournament;
    }

    @Override
    public Tournament getTournamentById(int id) {
        return null;
    }


    @Override
    public Tournament updateTournament(int id, Tournament tournament) {

        return tournament;
    }

    @Override
    public Tournament deleteTournament(int tournamentId) {

        return null;
    }

    private Tournament mapRowToTournament(SqlRowSet rs) {
        // Create a new Tournament object
        Tournament tournament = new Tournament();

        // Set the fields of the Tournament object from the result set
        tournament.setTournamentId(rs.getInt("tournament_id"));
        tournament.setSportId(rs.getInt("sport_id"));
        tournament.setName(rs.getString("name"));
        tournament.setSeason(rs.getString("season"));
        tournament.setStartDate(LocalDate.parse(rs.getString("start_date")));
        tournament.setEndDate(LocalDate.parse(rs.getString("end_date")));tournament.setNumberOfRounds(rs.getInt("number_of_rounds"));
        tournament.setEntryFee(rs.getInt("entry_fee"));
        tournament.setPrizeDescription(rs.getString("prize_description"));
        tournament.setLocation(rs.getString("location"));

        return tournament;
    }

}
