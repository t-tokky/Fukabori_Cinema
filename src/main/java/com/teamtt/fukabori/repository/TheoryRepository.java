package com.teamtt.fukabori.repository;

import java.util.List;

import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.NativeQuery;
import org.springframework.data.repository.query.Param;

import com.teamtt.fukabori.entity.Theory;


public interface TheoryRepository extends JpaRepository<Theory, Integer> {
    
    List<Theory> findByMovieId(Integer movieId, Sort sort);

    // 戻り値は更新したレコードの数となる(今回は1件更新なので、0 or 1)
    @Modifying(clearAutomatically = true)
    @NativeQuery("""
        UPDATE theory 
        SET favorite_count = favorite_count + 1 
        WHERE id = :id
    """)
    int incrementFavorite(@Param("id") Integer id);

    // マイナスはあり得ないことと、必ず戻り値が欲しいことを考えてGRETESTを使った
    @Modifying(clearAutomatically = true)
    @NativeQuery("""
        UPDATE theory 
        SET favorite_count = GREATEST(favorite_count - 1, 0) 
        WHERE id = :id
    """)
    int decrementFavorite(@Param("id") Integer id);
}
