package com.dmis.service;

import com.dmis.entity.Payable;

import java.util.List;
import java.util.Map;

public interface PayableService {
    List<Payable> findAll();
    Payable findById(Integer id);
    List<Payable> findByCondition(Map<String, Object> condition);
    int save(Payable payable);
    int update(Payable payable);
    int delete(Integer id);
}
