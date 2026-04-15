package com.dmis.service.impl;

import com.dmis.entity.Donor;
import com.dmis.mapper.DonorMapper;
import com.dmis.service.DonorService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
public class DonorServiceImpl implements DonorService {
    
    @Autowired
    private DonorMapper donorMapper;

    @Override
    public List<Donor> findAll() {
        return donorMapper.selectAll();
    }

    @Override
    public Donor findById(Integer id) {
        return donorMapper.selectById(id);
    }

    @Override
    public List<Donor> findByCondition(Map<String, Object> condition) {
        return donorMapper.selectByCondition(condition);
    }

    @Override
    public int save(Donor donor) {
        return donorMapper.insert(donor);
    }

    @Override
    public int update(Donor donor) {
        return donorMapper.update(donor);
    }

    @Override
    public int delete(Integer id) {
        return donorMapper.delete(id);
    }
}