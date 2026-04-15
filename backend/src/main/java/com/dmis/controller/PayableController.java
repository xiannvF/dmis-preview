package com.dmis.controller;

import com.dmis.entity.Payable;
import com.dmis.service.PayableService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/payables")
public class PayableController {

    @Autowired
    private PayableService payableService;

    @GetMapping
    public List<Payable> getAllPayables() {
        return payableService.findAll();
    }

    @GetMapping("/{id}")
    public Payable getPayableById(@PathVariable Integer id) {
        return payableService.findById(id);
    }

    @PostMapping("/search")
    public List<Payable> searchPayables(@RequestBody Map<String, Object> condition) {
        return payableService.findByCondition(condition);
    }

    @PostMapping
    public int createPayable(@RequestBody Payable payable) {
        return payableService.save(payable);
    }

    @PutMapping
    public int updatePayable(@RequestBody Payable payable) {
        return payableService.update(payable);
    }

    @DeleteMapping("/{id}")
    public int deletePayable(@PathVariable Integer id) {
        return payableService.delete(id);
    }
}
