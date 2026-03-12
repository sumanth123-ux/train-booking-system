package com.openSkale.trainbooking.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.openSkale.trainbooking.model.User;
import com.openSkale.trainbooking.service.UserService;


@RestController
@CrossOrigin
@RequestMapping("/api")
public class UserController {

@Autowired
UserService service;

@PostMapping("/signup")
public User signup(@RequestBody User user){

return service.register(user);

}

@PostMapping("/login")
public User login(@RequestBody User user){

return service.login(user.getEmail(),user.getPassword());

}
}