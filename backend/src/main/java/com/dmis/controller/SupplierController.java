package com.dmis.controller;

import com.dmis.entity.Supplier;
import com.dmis.service.SupplierService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/suppliers")
public class SupplierController {

    @Autowired
    private SupplierService supplierService;

    @GetMapping
    public List<Supplier> getAllSuppliers() {
        return supplierService.findAll();
    }

    @GetMapping("/{id}")
    public Supplier getSupplierById(@PathVariable Integer id) {
        return supplierService.findById(id);
    }

    @PostMapping("/search")
    public List<Supplier> searchSuppliers(@RequestBody Map<String, Object> condition) {
        return supplierService.findByCondition(condition);
    }

    @PostMapping
    public int createSupplier(@RequestBody Supplier supplier) {
        return supplierService.save(supplier);
    }

    @PutMapping
    public int updateSupplier(@RequestBody Supplier supplier) {
        return supplierService.update(supplier);
    }

    @DeleteMapping("/{id}")
    public int deleteSupplier(@PathVariable Integer id) {
        return supplierService.delete(id);
    }
}
