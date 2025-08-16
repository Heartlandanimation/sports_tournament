package com.techelevator.dao;

import com.techelevator.model.Match;
import java.util.List;

public interface MatchDao {
    Match getMatchById(int matchId);

    Match createMatch(Match match);

    List<Match> getMatches();

    void updateMatch(Match match);

    void deleteMatch(int matchId);

}


