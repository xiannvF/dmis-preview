package com.dmis.controller;

import com.dmis.entity.Inventory;
import com.dmis.service.InventoryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/inventory")
public class InventoryController {
    
    @Autowired
    private InventoryService inventoryService;

    @GetMapping
    public List<Inventory> getAllInventory() {
        return inventoryService.findAll();
    }

    @GetMapping("/{id}")
    public Inventory getInventoryById(@PathVariable Integer id) {
        return inventoryService.findById(id);
    }

    @PostMapping("/search")
    public List<Inventory> searchInventory(@RequestBody Map<String, Object> condition) {
        return inventoryService.findByCondition(condition);
    }

    @PostMapping
    public int createInventory(@RequestBody Inventory inventory) {
        return inventoryService.save(inventory);
    }

    @PutMapping
    public int updateInventory(@RequestBody Inventory inventory) {
        return inventoryService.update(inventory);
    }

    @DeleteMapping("/{id}")
    public int deleteInventory(@PathVariable Integer id) {
        return inventoryService.delete(id);
    }
}