package com.dmis.service;

import com.dmis.entity.Donor;

import java.util.List;
import java.util.Map;

public interface DonorService {
    List<Donor> findAll();
    Donor findById(Integer id);
    List<Donor> findByCondition(Map<String, Object> condition);
    int save(Donor donor);
    int update(Donor donor);
    int delete(Integer id);
}