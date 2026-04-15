package com.dmis.service.impl;

import com.dmis.entity.Inventory;
import com.dmis.mapper.InventoryMapper;
import com.dmis.service.InventoryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
public class InventoryServiceImpl implements InventoryService {
    
    @Autowired
    private InventoryMapper inventoryMapper;

    @Override
    public List<Inventory> findAll() {
        return inventoryMapper.selectAll();
    }

    @Override
    public Inventory findById(Integer id) {
        return inventoryMapper.selectById(id);
    }

    @Override
    public List<Inventory> findByCondition(Map<String, Object> condition) {
        return inventoryMapper.selectByCondition(condition);
    }

    @Override
    public int save(Inventory inventory) {
        return inventoryMapper.insert(inventory);
    }

    @Override
    public int update(Inventory inventory) {
        return inventoryMapper.update(inventory);
    }

    @Override
    public int delete(Integer id) {
        return inventoryMapper.delete(id);
    }
}