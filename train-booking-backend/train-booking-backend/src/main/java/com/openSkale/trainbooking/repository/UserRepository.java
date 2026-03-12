package com.openSkale.trainbooking.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.openSkale.trainbooking.model.User;


public interface UserRepository extends JpaRepository<User, Long>{

User findByEmail(String email);

}