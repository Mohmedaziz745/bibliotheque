package com.bibliotheque.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.ArrayList;
import java.util.List;

@Entity
@Getter
@Setter
@NoArgsConstructor
public class Livre {

    @Id
    private String isbn;

    private String titre;

    private int anneeParution;

    @ManyToMany
    @JoinTable(
            name = "livre_auteur",
            joinColumns = @JoinColumn(name = "isbn"),
            inverseJoinColumns = @JoinColumn(name = "id_auteur")
    )
    private List<Auteur> auteurs = new ArrayList<>();

    public Livre(String isbn, String titre, int anneeParution) {
        this.isbn = isbn;
        this.titre = titre;
        this.anneeParution = anneeParution;
    }
}
