package com.voting.entity;

import jakarta.persistence.*;

@Entity
public class Vote {

 @Id
 @GeneratedValue(strategy = GenerationType.IDENTITY)
 private Long voteId;

 @ManyToOne
 private Voter voter;

 @ManyToOne
 private Candidate candidate;

 public Long getVoteId() {
  return voteId;
 }

 public void setVoteId(Long voteId) {
  this.voteId = voteId;
 }

 public Voter getVoter() {
  return voter;
 }

 public void setVoter(Voter voter) {
  this.voter = voter;
 }

 public Candidate getCandidate() {
  return candidate;
 }

 public void setCandidate(Candidate candidate) {
  this.candidate = candidate;
 }

}