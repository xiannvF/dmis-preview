package com.dmis.service;

import com.dmis.entity.Gift;

import java.util.List;
import java.util.Map;

public interface GiftService {
    List<Gift> findAll();
    Gift findById(Integer id);
    List<Gift> findByCondition(Map<String, Object> condition);
    int save(Gift gift);
    int update(Gift gift);
    int delete(Integer id);
}