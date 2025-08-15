package com.techelevator.model;

public class Team {

    private int teamId;

    private int sportId;

    private String teamName;

    private int UserId;

    private boolean acceptingMembers;

    private int numberOfMembers;

    public Team(int teamId, int sportId, String teamName, int captainUserId, boolean acceptingMembers, int numberOfMembers) {
        this.teamId = teamId;
        this.sportId = sportId;
        this.teamName = teamName;
        this.UserId = captainUserId;
        this.acceptingMembers = acceptingMembers;
        this.numberOfMembers = numberOfMembers;
    }

    public int getTeamId() {
        return teamId;
    }

    public void setTeamId(int teamId) {
        this.teamId = teamId;
    }

    public int getSportId() {
        return sportId;
    }

    public void setSportId(int sportId) {
        this.sportId = sportId;
    }

    public String getName() {
        return teamName;
    }

    public void setName(String name) {
        this.teamName = name;
    }

    public int getUserId() {
        return UserId;
    }

    public void setUserId(int userId) {
        this.UserId = userId;
    }

    public boolean isAcceptingMembers() {
        return acceptingMembers;
    }

    public void setAcceptingMembers(boolean acceptingMembers) {
        this.acceptingMembers = acceptingMembers;
    }

    public int getNumberOfMembers() {
        return numberOfMembers;
    }

    public void setNumberOfMembers(int numberOfMembers) {
        this.numberOfMembers = numberOfMembers;
    }

// OPTIONAL OPTIONAL OPTIONAL
    @Override
    public String toString() {
        return "Team{" +
                "teamId=" + teamId +
                ", sportId=" + sportId +
                ", teamName='" + teamName + '\'' +
                ", captainUserId=" + UserId +
                ", acceptingMembers=" + acceptingMembers +
                ", numberOfMembers=" + numberOfMembers +
                '}';
    }


}
