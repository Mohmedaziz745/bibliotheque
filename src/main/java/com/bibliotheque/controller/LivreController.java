package com.bibliotheque.controller;

import com.bibliotheque.model.Auteur;
import com.bibliotheque.model.Livre;
import com.bibliotheque.repository.AuteurRepository;
import com.bibliotheque.repository.LivreRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

@Controller
@RequestMapping("/livre")
public class LivreController {

    @Autowired
    private LivreRepository livreRepository;

    @Autowired
    private AuteurRepository auteurRepository;

    @GetMapping("/gererLivres")
    public String gererLivres(Model model) {
        model.addAttribute("livres", livreRepository.findAll());
        return "gererLivres";
    }

    @PostMapping("/ajouterLivre")
    public String ajouterLivre(@RequestParam("isbn") String isbn,
                                @RequestParam("titre") String titre,
                                @RequestParam("anneeParution") int anneeParution) {
        Livre livre = new Livre(isbn, titre, anneeParution);
        livreRepository.save(livre);
        return "redirect:/livre/gererLivres";
    }

    @GetMapping("/affecterAuteur")
    public String affecterAuteur(Model model) {
        model.addAttribute("livres", livreRepository.findAll());
        model.addAttribute("auteurs", auteurRepository.findAll());
        return "affecterAuteur";
    }

    @PostMapping("/ajouterAffectation")
    public String ajouterAffectation(@RequestParam("isbnLivre") String isbnLivre,
                                      @RequestParam("idAuteur") Long idAuteur) {
        Livre livre = livreRepository.findById(isbnLivre).orElse(null);
        Auteur auteur = auteurRepository.findById(idAuteur).orElse(null);

        if (livre != null && auteur != null) {
            if (!livre.getAuteurs().contains(auteur)) {
                livre.getAuteurs().add(auteur);
                livreRepository.save(livre);
                // Ajouter 10 points à l'auteur
                auteur.setNbrePoints(auteur.getNbrePoints() + 10);
                auteurRepository.save(auteur);
            }
        }
        return "redirect:/livre/affecterAuteur";
    }
}
