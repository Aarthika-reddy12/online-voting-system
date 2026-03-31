package com.voting.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.voting.entity.*;
import com.voting.repository.*;

@Service
public class VotingService {

 @Autowired
 private VoterRepository voterRepo;

 @Autowired
 private CandidateRepository candidateRepo;

 @Autowired
 private VoteRepository voteRepo;

 public String castVote(Long voterId, Long candidateId) {

  Voter voter = voterRepo.findById(voterId).orElse(null);

  if(voter.isHasVoted()) {
   return "You already voted!";
  }

  Candidate candidate = candidateRepo.findById(candidateId).orElse(null);

  Vote vote = new Vote();
  vote.setVoter(voter);
  vote.setCandidate(candidate);

  voteRepo.save(vote);

  voter.setHasVoted(true);
  voterRepo.save(voter);

  return "Vote Cast Successfully";
 }

}