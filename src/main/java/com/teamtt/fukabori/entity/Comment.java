package com.teamtt.fukabori.entity;

import java.time.LocalDateTime;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;


@Entity
@Table(name = "comment")
@NoArgsConstructor 
@AllArgsConstructor 
@Data
public class Comment {

    @Id 
    @GeneratedValue (strategy = GenerationType.IDENTITY)
    private Integer id;
    
    private Integer theoryId;
    private String username;
    private String content;
    private LocalDateTime createdAt;

    @PrePersist 
    public void PrePersist() {
        if (createdAt == null) {
            this.createdAt = LocalDateTime.now();
        }
    }
}
