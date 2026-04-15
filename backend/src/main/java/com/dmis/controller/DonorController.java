package com.dmis.controller;

import com.dmis.entity.Donor;
import com.dmis.service.DonorService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/donors")
public class DonorController {
    
    @Autowired
    private DonorService donorService;

    @GetMapping
    public List<Donor> getAllDonors() {
        return donorService.findAll();
    }

    @GetMapping("/{id}")
    public Donor getDonorById(@PathVariable Integer id) {
        return donorService.findById(id);
    }

    @PostMapping("/search")
    public List<Donor> searchDonors(@RequestBody Map<String, Object> condition) {
        return donorService.findByCondition(condition);
    }

    @PostMapping
    public int createDonor(@RequestBody Donor donor) {
        return donorService.save(donor);
    }

    @PutMapping
    public int updateDonor(@RequestBody Donor donor) {
        return donorService.update(donor);
    }

    @DeleteMapping("/{id}")
    public int deleteDonor(@PathVariable Integer id) {
        return donorService.delete(id);
    }
}