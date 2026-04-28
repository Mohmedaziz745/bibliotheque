package com.bibliotheque.controller;


import com.bibliotheque.model.Auteur;
import com.bibliotheque.repository.AuteurRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

@Controller
@RequestMapping("/auteur")
public class AuteurController {

    @Autowired
    private AuteurRepository auteurRepository;

    @GetMapping("/gererAuteurs")
    public String gererAuteurs(Model model) {
        model.addAttribute("auteurs", auteurRepository.findAll());
        model.addAttribute("auteur", new Auteur());
        return "gererAuteurs";
    }

    @PostMapping("/ajouterAuteur")
    public String ajouterAuteur(@RequestParam("nomPrenom") String nomPrenom) {
        Auteur auteur = new Auteur(nomPrenom);
        auteurRepository.save(auteur);
        return "redirect:/auteur/gererAuteurs";
    }
}
