package com.dmis.service.impl;

import com.dmis.entity.Gift;
import com.dmis.mapper.GiftMapper;
import com.dmis.service.GiftService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
public class GiftServiceImpl implements GiftService {
    
    @Autowired
    private GiftMapper giftMapper;

    @Override
    public List<Gift> findAll() {
        return giftMapper.selectAll();
    }

    @Override
    public Gift findById(Integer id) {
        return giftMapper.selectById(id);
    }

    @Override
    public List<Gift> findByCondition(Map<String, Object> condition) {
        return giftMapper.selectByCondition(condition);
    }

    @Override
    public int save(Gift gift) {
        return giftMapper.insert(gift);
    }

    @Override
    public int update(Gift gift) {
        return giftMapper.update(gift);
    }

    @Override
    public int delete(Integer id) {
        return giftMapper.delete(id);
    }
}