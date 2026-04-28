package com.bibliotheque.controller;

import com.bibliotheque.model.Auteur;
import com.bibliotheque.repository.AuteurRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/auteur")
@CrossOrigin(origins = "http://localhost:3000")
public class AuteurRestController {

    @Autowired
    private AuteurRepository auteurRepository;

    // GET /auteur/all → liste tous les auteurs
    @GetMapping("/all")
    public List<Auteur> getAllAuteurs() {
        return auteurRepository.findAll();
    }

    // POST /auteur/ajouter?nomPrenom=... → ajoute un auteur
    @PostMapping("/ajouter")
    public ResponseEntity<Auteur> ajouterAuteur(@RequestParam String nomPrenom) {
        Auteur auteur = new Auteur(nomPrenom);
        return ResponseEntity.ok(auteurRepository.save(auteur));
    }
}
