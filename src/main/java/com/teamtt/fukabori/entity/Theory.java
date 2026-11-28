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
    // 初期値を設定(JPAではDEFAULT指定が効かないらしい)
    private Integer favoriteCount = 0;
    private boolean isSpoiler;
    private LocalDateTime createdAt;

    // insertのタイミングで処理を行うためのアノテーション
    // 取得(select)時にもEntityが自動で作られているので、その時には処理しないようにする
    @PrePersist 
    public void PrePersist() {
        if (this.createdAt == null) {
            this.createdAt = LocalDateTime.now();
        }
    }
}

/**memo
 * JPAのアノテーションはjakartaを使う
 * @TableはDBのテーブルと紐づけ
 * @ColumnはDBのカラムとの紐づけ(camel <=> snakeを自動でやってくれるので今回は使わない)
 * 
 */