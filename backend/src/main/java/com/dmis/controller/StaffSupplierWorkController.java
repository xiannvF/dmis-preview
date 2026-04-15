package com.dmis.controller;

import com.dmis.entity.StaffSupplierWork;
import com.dmis.service.StaffSupplierWorkService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/staff-supplier-work")
public class StaffSupplierWorkController {

    @Autowired
    private StaffSupplierWorkService staffSupplierWorkService;

    @GetMapping
    public List<StaffSupplierWork> getAllStaffSupplierWork() {
        return staffSupplierWorkService.findAll();
    }

    @GetMapping("/{staffId}/{supplierId}")
    public StaffSupplierWork getStaffSupplierWorkById(@PathVariable Integer staffId, @PathVariable Integer supplierId) {
        Map<String, Integer> ids = new HashMap<>();
        ids.put("staffId", staffId);
        ids.put("supplierId", supplierId);
        return staffSupplierWorkService.findById(ids);
    }

    @PostMapping("/search")
    public List<StaffSupplierWork> searchStaffSupplierWork(@RequestBody Map<String, Object> condition) {
        return staffSupplierWorkService.findByCondition(condition);
    }

    @PostMapping
    public int createStaffSupplierWork(@RequestBody StaffSupplierWork staffSupplierWork) {
        return staffSupplierWorkService.save(staffSupplierWork);
    }

    @DeleteMapping("/{staffId}/{supplierId}")
    public int deleteStaffSupplierWork(@PathVariable Integer staffId, @PathVariable Integer supplierId) {
        Map<String, Integer> ids = new HashMap<>();
        ids.put("staffId", staffId);
        ids.put("supplierId", supplierId);
        return staffSupplierWorkService.delete(ids);
    }

    @DeleteMapping("/staff/{staffId}")
    public int deleteStaffSupplierWorkByStaffId(@PathVariable Integer staffId) {
        return staffSupplierWorkService.deleteByStaffId(staffId);
    }
}
