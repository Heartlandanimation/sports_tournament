package com.techelevator.controller;

import com.techelevator.dao.MatchDao;
import com.techelevator.model.Match;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/matches")
@CrossOrigin
public class MatchController {

    private final MatchDao matchDao;

    public MatchController(MatchDao matchDao) {
        this.matchDao = matchDao;
    }

    @GetMapping
    public List<Match> getAllMatches() {
        return matchDao.getMatches();
    }

    @GetMapping("/{id}")
    public Match getMatchById(@PathVariable int id) {
        return matchDao.getMatchById(id);
    }

    @PostMapping
    public Match createMatch(@RequestBody Match match) {
        return matchDao.createMatch(match);
    }

    @PutMapping("/{id}")
    public Match updateMatch(@PathVariable int id, @RequestBody Match match) {
        match.setMatchId(id);
        matchDao.updateMatch(match);
        return matchDao.getMatchById(id);
    }

    @DeleteMapping("/{id}")
    public void deleteMatch(@PathVariable int id) {
        matchDao.deleteMatch(id);
    }
}

