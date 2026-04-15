package com.dmis.service.impl;

import com.dmis.entity.Feedback;
import com.dmis.mapper.FeedbackMapper;
import com.dmis.service.FeedbackService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
public class FeedbackServiceImpl implements FeedbackService {
    
    @Autowired
    private FeedbackMapper feedbackMapper;

    @Override
    public List<Feedback> findAll() {
        return feedbackMapper.selectAll();
    }

    @Override
    public Feedback findById(Integer id) {
        return feedbackMapper.selectById(id);
    }

    @Override
    public List<Feedback> findByCondition(Map<String, Object> condition) {
        return feedbackMapper.selectByCondition(condition);
    }

    @Override
    public int save(Feedback feedback) {
        return feedbackMapper.insert(feedback);
    }

    @Override
    public int update(Feedback feedback) {
        return feedbackMapper.update(feedback);
    }

    @Override
    public int delete(Integer id) {
        return feedbackMapper.delete(id);
    }
}