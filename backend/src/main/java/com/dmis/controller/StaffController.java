package com.dmis.controller;

import com.dmis.entity.Staff;
import com.dmis.service.StaffService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/staff")
public class StaffController {

    @Autowired
    private StaffService staffService;

    @GetMapping
    public List<Staff> getAllStaff() {
        return staffService.findAll();
    }

    @GetMapping("/{id}")
    public Staff getStaffById(@PathVariable Integer id) {
        return staffService.findById(id);
    }

    @PostMapping("/search")
    public List<Staff> searchStaff(@RequestBody Map<String, Object> condition) {
        return staffService.findByCondition(condition);
    }

    @PostMapping
    public int createStaff(@RequestBody Staff staff) {
        return staffService.save(staff);
    }

    @PutMapping
    public int updateStaff(@RequestBody Staff staff) {
        return staffService.update(staff);
    }

    @DeleteMapping("/{id}")
    public int deleteStaff(@PathVariable Integer id) {
        return staffService.delete(id);
    }
}
