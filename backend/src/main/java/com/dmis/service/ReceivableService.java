package com.dmis.service;

import com.dmis.entity.Receivable;

import java.util.List;
import java.util.Map;

public interface ReceivableService {
    List<Receivable> findAll();
    Receivable findById(Integer id);
    List<Receivable> findByCondition(Map<String, Object> condition);
    int save(Receivable receivable);
    int update(Receivable receivable);
    int delete(Integer id);
}