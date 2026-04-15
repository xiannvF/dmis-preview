package com.dmis.service.impl;

import com.dmis.entity.Staff;
import com.dmis.mapper.StaffMapper;
import com.dmis.service.StaffService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
public class StaffServiceImpl implements StaffService {

    @Autowired
    private StaffMapper staffMapper;

    @Override
    public List<Staff> findAll() {
        return staffMapper.selectAll();
    }

    @Override
    public Staff findById(Integer id) {
        return staffMapper.selectById(id);
    }

    @Override
    public List<Staff> findByCondition(Map<String, Object> condition) {
        return staffMapper.selectByCondition(condition);
    }

    @Override
    public int save(Staff staff) {
        return staffMapper.insert(staff);
    }

    @Override
    public int update(Staff staff) {
        return staffMapper.update(staff);
    }

    @Override
    public int delete(Integer id) {
        return staffMapper.delete(id);
    }
}
