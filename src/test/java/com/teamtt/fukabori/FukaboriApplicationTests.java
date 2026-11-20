package com.teamtt.fukabori;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import com.teamtt.fukabori.repository.MovieRepository;

@SpringBootTest
class FukaboriApplicationTests {

	@Autowired 
	MovieRepository mRepo;

	@Test
	void contextLoads() {
	}

	@Test 
	void repositoryから値を取得できる() {
		System.out.println("テスト開始");
		System.out.println(mRepo.findAll());
	}

}
