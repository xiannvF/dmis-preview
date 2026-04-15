package com.dmis.service;

import com.dmis.entity.Feedback;

import java.util.List;
import java.util.Map;

public interface FeedbackService {
    List<Feedback> findAll();
    Feedback findById(Integer id);
    List<Feedback> findByCondition(Map<String, Object> condition);
    int save(Feedback feedback);
    int update(Feedback feedback);
    int delete(Integer id);
}