package com.voting.entity;

import jakarta.persistence.*;

@Entity
public class Voter {

 @Id
 @GeneratedValue(strategy = GenerationType.IDENTITY)
 private Long voterId;

 private String name;

 private String email;

 private String password;

 private boolean hasVoted=false;

 public Long getVoterId() {
  return voterId;
 }

 public void setVoterId(Long voterId) {
  this.voterId = voterId;
 }

 public String getName() {
  return name;
 }

 public void setName(String name) {
  this.name = name;
 }

 public String getEmail() {
  return email;
 }

 public void setEmail(String email) {
  this.email = email;
 }

 public String getPassword() {
  return password;
 }

 public void setPassword(String password) {
  this.password = password;
 }

 public boolean isHasVoted() {
  return hasVoted;
 }

 public void setHasVoted(boolean hasVoted) {
  this.hasVoted = hasVoted;
 }

}