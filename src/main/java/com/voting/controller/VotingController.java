package com.voting.controller;

import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@CrossOrigin(origins = "*")
public class VotingController {

    // TEMP storage (no DB needed for now)
    List<Map<String, String>> users = new ArrayList<>();
    Map<String, Integer> votes = new HashMap<>();

    public VotingController() {
        votes.put("BRS", 0);
        votes.put("Congress", 0);
        votes.put("BJP", 0);
    }

    // REGISTER
    @PostMapping("/register")
    public String register(@RequestBody Map<String, String> user) {
        users.add(user);
        return "Registered";
    }

    // LOGIN
    @PostMapping("/login")
    public String login(@RequestBody Map<String, String> loginData) {

        for (Map<String, String> user : users) {
            if (user.get("name").equals(loginData.get("name")) &&
                user.get("password").equals(loginData.get("password"))) {
                return "Login Success";
            }
        }

        throw new RuntimeException("User not found");
    }

    // CANDIDATES
    @GetMapping("/candidates")
    public List<String> getCandidates() {
        return Arrays.asList("BRS", "Congress", "BJP");
    }

    // VOTE
    @PostMapping("/vote")
    public String vote(@RequestBody Map<String, String> data) {
        String party = data.get("party");
        votes.put(party, votes.get(party) + 1);
        return "Voted";
    }

    // RESULTS
    @GetMapping("/results")
    public Map<String, Integer> results() {
        return votes;
    }
}