package com.openSkale.trainbooking.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.openSkale.trainbooking.model.Train;
import com.openSkale.trainbooking.repository.TrainRepository;



@Service
public class TrainService {

@Autowired
TrainRepository repo;

public List<Train> search(String source,String destination){

return repo.findBySourceAndDestination(source,destination);

}

public Train addTrain(Train train){

return repo.save(train);

}

}