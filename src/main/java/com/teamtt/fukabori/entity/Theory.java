package com.teamtt.fukabori.entity;

import java.time.LocalDateTime;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "theory")
@NoArgsConstructor 
@AllArgsConstructor 
@Data
public class Theory {
    
    @Id 
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    private String title;
    private String username;
    private Integer movieId;
    private String content;
    private Integer favoriteCount;
    private boolean isSpoiler;
    private LocalDateTime createdAt;

}

/**memo
 * JPAのアノテーションはjakartaを使う
 * @TableはDBのテーブルと紐づけ
 * @ColumnはDBのカラムとの紐づけ(camel <=> snakeを自動でやってくれるので今回は使わない)
 * 
 */