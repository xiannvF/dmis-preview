package com.dmis.service;

import com.dmis.entity.Inventory;

import java.util.List;
import java.util.Map;

public interface InventoryService {
    List<Inventory> findAll();
    Inventory findById(Integer id);
    List<Inventory> findByCondition(Map<String, Object> condition);
    int save(Inventory inventory);
    int update(Inventory inventory);
    int delete(Integer id);
}