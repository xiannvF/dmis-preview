package com.dmis.service.impl;

import com.dmis.entity.Payable;
import com.dmis.mapper.PayableMapper;
import com.dmis.service.PayableService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
public class PayableServiceImpl implements PayableService {

    @Autowired
    private PayableMapper payableMapper;

    @Override
    public List<Payable> findAll() {
        return payableMapper.selectAll();
    }

    @Override
    public Payable findById(Integer id) {
        return payableMapper.selectById(id);
    }

    @Override
    public List<Payable> findByCondition(Map<String, Object> condition) {
        return payableMapper.selectByCondition(condition);
    }

    @Override
    public int save(Payable payable) {
        return payableMapper.insert(payable);
    }

    @Override
    public int update(Payable payable) {
        return payableMapper.update(payable);
    }

    @Override
    public int delete(Integer id) {
        return payableMapper.delete(id);
    }
}
