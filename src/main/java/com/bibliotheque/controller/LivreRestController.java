package com.bibliotheque.controller;

import com.bibliotheque.model.Auteur;
import com.bibliotheque.model.Livre;
import com.bibliotheque.repository.AuteurRepository;
import com.bibliotheque.repository.LivreRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/livre")
@CrossOrigin(origins = "http://localhost:3000")
public class LivreRestController {

    @Autowired
    private LivreRepository livreRepository;

    @Autowired
    private AuteurRepository auteurRepository;

    // GET /livre/all → liste tous les livres
    @GetMapping("/all")
    public List<Livre> getAllLivres() {
        return livreRepository.findAll();
    }

    // POST /livre/ajouter?isbn=...&titre=...&anneeParution=...
    @PostMapping("/ajouter")
    public ResponseEntity<Livre> ajouterLivre(
            @RequestParam String isbn,
            @RequestParam String titre,
            @RequestParam int anneeParution) {
        if (livreRepository.existsById(isbn)) {
            return ResponseEntity.badRequest().build();
        }
        Livre livre = new Livre(isbn, titre, anneeParution);
        return ResponseEntity.ok(livreRepository.save(livre));
    }

    // POST /livre/affecter?isbnLivre=...&idAuteur=...
    @PostMapping("/affecter")
    public ResponseEntity<String> affecterAuteur(
            @RequestParam String isbnLivre,
            @RequestParam Long idAuteur) {

        Livre livre = livreRepository.findById(isbnLivre).orElse(null);
        Auteur auteur = auteurRepository.findById(idAuteur).orElse(null);

        if (livre == null || auteur == null) {
            return ResponseEntity.badRequest().body("Livre ou Auteur introuvable.");
        }
        if (livre.getAuteurs().contains(auteur)) {
            return ResponseEntity.badRequest().body("Association déjà existante.");
        }

        livre.getAuteurs().add(auteur);
        livreRepository.save(livre);

        auteur.setNbrePoints(auteur.getNbrePoints() + 10);
        auteurRepository.save(auteur);

        return ResponseEntity.ok("Affectation réussie !");
    }
}
