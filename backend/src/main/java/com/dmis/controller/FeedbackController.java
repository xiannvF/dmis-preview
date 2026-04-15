package com.dmis.controller;

import com.dmis.entity.Feedback;
import com.dmis.service.FeedbackService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/feedback")
public class FeedbackController {
    
    @Autowired
    private FeedbackService feedbackService;

    @GetMapping
    public List<Feedback> getAllFeedback() {
        return feedbackService.findAll();
    }

    @GetMapping("/{id}")
    public Feedback getFeedbackById(@PathVariable Integer id) {
        return feedbackService.findById(id);
    }

    @PostMapping("/search")
    public List<Feedback> searchFeedback(@RequestBody Map<String, Object> condition) {
        return feedbackService.findByCondition(condition);
    }

    @PostMapping
    public int createFeedback(@RequestBody Feedback feedback) {
        return feedbackService.save(feedback);
    }

    @PutMapping
    public int updateFeedback(@RequestBody Feedback feedback) {
        return feedbackService.update(feedback);
    }

    @DeleteMapping("/{id}")
    public int deleteFeedback(@PathVariable Integer id) {
        return feedbackService.delete(id);
    }
}