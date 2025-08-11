package com.techelevator.controller;

import com.techelevator.dao.TournamentDao;
import com.techelevator.model.Tournament;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;

@RestController
@CrossOrigin
@PreAuthorize("isAuthenticated")
@RequestMapping( path = "")
public class TournamentController {

    @Autowired
    private TournamentDao dao;

    @RequestMapping(path = "/tournament", method = RequestMethod.GET)
    public List<Tournament> getAllTournament(){
        return dao.getAllTournament();
    }

    @PreAuthorize("isAuthenticated")
    @RequestMapping(path = "/tournament", method = RequestMethod.POST)
    public ResponseEntity<Tournament> createTournament(@RequestBody Tournament tournament, Principal principal) {
        // Call the DAO to create the tournament and pass the Principal to get the organizerId
        Tournament createdTournament = dao.createTournament(tournament, principal);
        // Return the created tournament with status 201 (Created)
        return new ResponseEntity<>(createdTournament, HttpStatus.CREATED);
    }

}
