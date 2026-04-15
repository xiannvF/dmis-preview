package com.dmis.controller;

import com.dmis.entity.Receivable;
import com.dmis.service.ReceivableService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/receivables")
public class ReceivableController {
    
    @Autowired
    private ReceivableService receivableService;

    @GetMapping
    public List<Receivable> getAllReceivables() {
        return receivableService.findAll();
    }

    @GetMapping("/{id}")
    public Receivable getReceivableById(@PathVariable Integer id) {
        return receivableService.findById(id);
    }

    @PostMapping("/search")
    public List<Receivable> searchReceivables(@RequestBody Map<String, Object> condition) {
        return receivableService.findByCondition(condition);
    }

    @PostMapping
    public int createReceivable(@RequestBody Receivable receivable) {
        return receivableService.save(receivable);
    }

    @PutMapping
    public int updateReceivable(@RequestBody Receivable receivable) {
        return receivableService.update(receivable);
    }

    @DeleteMapping("/{id}")
    public int deleteReceivable(@PathVariable Integer id) {
        return receivableService.delete(id);
    }
}