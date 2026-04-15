package com.dmis.service.impl;

import com.dmis.entity.Receivable;
import com.dmis.mapper.ReceivableMapper;
import com.dmis.service.ReceivableService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
public class ReceivableServiceImpl implements ReceivableService {
    
    @Autowired
    private ReceivableMapper receivableMapper;

    @Override
    public List<Receivable> findAll() {
        return receivableMapper.selectAll();
    }

    @Override
    public Receivable findById(Integer id) {
        return receivableMapper.selectById(id);
    }

    @Override
    public List<Receivable> findByCondition(Map<String, Object> condition) {
        return receivableMapper.selectByCondition(condition);
    }

    @Override
    public int save(Receivable receivable) {
        return receivableMapper.insert(receivable);
    }

    @Override
    public int update(Receivable receivable) {
        return receivableMapper.update(receivable);
    }

    @Override
    public int delete(Integer id) {
        return receivableMapper.delete(id);
    }
}