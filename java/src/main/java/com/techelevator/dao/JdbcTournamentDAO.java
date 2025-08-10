package com.techelevator.dao;

import com.techelevator.exception.DaoException;
import com.techelevator.model.Tournament;
import com.techelevator.model.User;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.jdbc.CannotGetJdbcConnectionException;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.support.rowset.SqlRowSet;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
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


    @Override
    public List<Tournament> getAllTournament() {
        List<Tournament> tournaments = new ArrayList<>();

        String sql = "SELECT * from products;";
        SqlRowSet results = template.queryForRowSet(sql);
        return tournaments;
    }

    @Override
    public Tournament createTournament(Tournament tournament, Principal principal) {
        // SQL query to insert a new tournament
        String sql = """
        INSERT INTO tournament (sport_id, name, season, start_date, end_date, 
                                number_of_rounds, entry_fee, prize_description, location) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?) 
        RETURNING tournament_id
    """;

        try {
            // Get the organizerId from the Principal (this assumes the Principal is a logged-in user)
            int organizerId = Integer.parseInt(principal.getName());  // Assuming user ID is stored in Principal

            // Execute the query and retrieve the generated tournament_id
            Integer tournamentId = jdbcTemplate.queryForObject(
                    sql,
                    Integer.class,
                    tournament.getSportId(),
                    tournament.getName(),
                    tournament.getSeason(),
                    tournament.getStartDate(),
                    tournament.getEndDate(),
                    tournament.getNumberOfRounds(),
                    organizerId,  // This will be set as the organizer ID
                    tournament.getEntryFee(),
                    tournament.getPrizeDescription(),
                    tournament.getLocation()
            );

            // Set the generated tournament_id to the tournament object
            tournament.setTournamentId(tournamentId);

        } catch (CannotGetJdbcConnectionException e) {
            throw new DaoException("Unable to connect to server or database", e);
        } catch (DataIntegrityViolationException e) {
            throw new DaoException("Data integrity violation", e);
        }
        // Return the created tournament object with the generated ID
        return tournament;
    }

    @Override
    public Tournament getTournamentById(int id) {
        return null;
    }


    @Override
    public void updateTournament(int id, Tournament tournament) {

    }

    @Override
    public void deleteTournament(int tournamentId) {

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
//        tournament.setOrganizerId(rs.getInt("organizer_id"));
        tournament.setEntryFee(rs.getInt("entry_fee"));
        tournament.setPrizeDescription(rs.getString("prize_description"));
        tournament.setLocation(rs.getString("location"));

        return tournament;
    }

}
