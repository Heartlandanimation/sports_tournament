package com.techelevator.model;

public class Team {

    private int teamId;
    private int sportId;
    private String teamName;
    private int userId;
    private boolean acceptingMembers;
    private int numberOfMembers;

    public Team(int teamId, int sportId, String teamName, int userId, boolean acceptingMembers, int numberOfMembers) {
        this.teamId = teamId;
        this.sportId = sportId;
        this.teamName = teamName;
        this.userId = userId;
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

    public String getTeamName() {
        return teamName;
    }

    public void setTeamName(String teamName) {
        this.teamName = teamName;
    }

    public int getUserId() {
        return userId;
    }

    public void setUserId(int userId) {
        this.userId = userId;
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

    @Override
    public String toString() {
        return "Team{" +
                "teamId=" + teamId +
                ", sportId=" + sportId +
                ", teamName='" + teamName + '\'' +
                ", userId=" + userId +
                ", acceptingMembers=" + acceptingMembers +
                ", numberOfMembers=" + numberOfMembers +
                '}';
    }
}
