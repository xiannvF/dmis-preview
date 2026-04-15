package com.dmis.controller;

import com.dmis.entity.Gift;
import com.dmis.service.GiftService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/gifts")
public class GiftController {
    
    @Autowired
    private GiftService giftService;

    @GetMapping
    public List<Gift> getAllGifts() {
        return giftService.findAll();
    }

    @GetMapping("/{id}")
    public Gift getGiftById(@PathVariable Integer id) {
        return giftService.findById(id);
    }

    @PostMapping("/search")
    public List<Gift> searchGifts(@RequestBody Map<String, Object> condition) {
        return giftService.findByCondition(condition);
    }

    @PostMapping
    public int createGift(@RequestBody Gift gift) {
        return giftService.save(gift);
    }

    @PutMapping
    public int updateGift(@RequestBody Gift gift) {
        return giftService.update(gift);
    }

    @DeleteMapping("/{id}")
    public int deleteGift(@PathVariable Integer id) {
        return giftService.delete(id);
    }
}