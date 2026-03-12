package com.openSkale.trainbooking.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.openSkale.trainbooking.model.Train;
import com.openSkale.trainbooking.service.TrainService;


@RestController
@CrossOrigin
@RequestMapping("/api")
public class TrainController {

@Autowired
TrainService service;

@GetMapping("/trains")
public List<Train> searchTrain(

@RequestParam String source,
@RequestParam String destination){

return service.search(source,destination);

}

@PostMapping("/train")
public Train addTrain(@RequestBody Train train){

return service.addTrain(train);

}

}
