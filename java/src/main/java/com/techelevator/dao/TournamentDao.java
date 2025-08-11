package com.techelevator.dao;

import com.techelevator.model.Tournament;

import java.security.Principal;
import java.util.List;

public interface TournamentDao {
    List<Tournament> getAllTournament();

    Tournament createTournament(Tournament tournament, Principal principal);

    Tournament getTournamentById(int id);

    Tournament updateTournament(int id, Tournament tournament);

    Tournament deleteTournament(int tournamentId);
    //Maybe don't need principle at this point



//
//    Tournament getTournamentById(int id);
//
//    void updateTournament(int id, Tournament tournament);
//
//    void deleteTournament(int tournamentId);


//    Tournament getTournamentTeams(int id); //You'll find the tournament by Id, and it'll list all teams inside the tournament container.








}
