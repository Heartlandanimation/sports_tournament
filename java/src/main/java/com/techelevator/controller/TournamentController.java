package com.techelevator.controller;

import com.techelevator.dao.TournamentDao;
import com.techelevator.dao.UserDao;
import com.techelevator.exception.DaoException;
import com.techelevator.model.Tournament;
import com.techelevator.model.User;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.security.Principal;
import java.util.ArrayList;
import java.util.List;

@RestController
@CrossOrigin
@RequestMapping("/tournament")
@PreAuthorize("isAuthenticated()")
public class TournamentController {

    private TournamentDao tournamentDao;
    private UserDao userDao;

    @Autowired
    public TournamentController(TournamentDao tournamentDao) {
        this.tournamentDao = tournamentDao;
//        this.userDao = userDao;
    }


//    @PreAuthorize("hasRole('ADMIN')")
    @RequestMapping(method = RequestMethod.GET)
    public List<Tournament> getTournaments() {
        try {
            return tournamentDao.getTournaments(); // calls the implementation
        } catch (DaoException e) {
            throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, e.getMessage(), e);
        }
    }

//    @PreAuthorize("hasRole('ADMIN')")
//    @PreAuthorize("hasRole('CAPTAIN')")
    @PostMapping
    public ResponseEntity<Tournament> createTournament(@RequestBody Tournament tournament, Principal principal) {
        String username = principal.getName();
        User user = userDao.getUserByUsername(username);
        System.out.println("User fetched: " + user);
        if (user == null) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "User not found.");
        }

        Tournament createdTournament = tournamentDao.createTournament(tournament, user.getId());
        return new ResponseEntity<>(createdTournament, HttpStatus.CREATED);
    }
}

@ResponseStatus(HttpStatus.OK)
@RequestMapping(path = "/{tournamentId}", method = RequestMethod.PUT)
public Tournament updateTournament(@PathVariable int tournamentId,
                                   @Valid @RequestBody Tournament updatedTournament,
                                   Principal principal) {
    try {
        Tournament existingTournament = TournamentDao.getTournamentById(tournamentId);
        if (existingTournament == null) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Tournament not found.");
        }

        updatedTournament.setTournamentId(tournamentId);
        return tournamentDao.updateTournament(tournamentId, updatedTournament);

    } catch (DaoException e) {
        throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, "Tournament update failed.", e);
    }
}


