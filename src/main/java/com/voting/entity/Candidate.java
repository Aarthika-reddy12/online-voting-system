package com.voting.entity;

import jakarta.persistence.*;

@Entity
public class Candidate {

 @Id
 @GeneratedValue(strategy = GenerationType.IDENTITY)
 private Long candidateId;

 private String name;

 private String party;

 public Long getCandidateId() {
  return candidateId;
 }

 public void setCandidateId(Long candidateId) {
  this.candidateId = candidateId;
 }

 public String getName() {
  return name;
 }

 public void setName(String name) {
  this.name = name;
 }

 public String getParty() {
  return party;
 }

 public void setParty(String party) {
  this.party = party;
 }

}