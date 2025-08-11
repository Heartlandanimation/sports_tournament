package com.techelevator.dao;

import com.techelevator.model.Tournament;

import java.security.Principal;
import java.util.List;

public interface TournamentDao {
    List<Tournament> getAllTournament();

    Tournament createTournament(Tournament tournament, int organizerId);

}
