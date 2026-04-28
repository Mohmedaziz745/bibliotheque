package com.bibliotheque.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Getter
@Setter
@NoArgsConstructor
public class Auteur {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long idAuteur;

    private String nomPrenom;

    private int nbrePoints;

    public Auteur(String nomPrenom) {
        this.nomPrenom = nomPrenom;
        this.nbrePoints = 0;
    }
}
