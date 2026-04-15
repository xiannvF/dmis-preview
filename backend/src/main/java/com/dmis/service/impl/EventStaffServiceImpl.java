package com.dmis.service.impl;

import com.dmis.entity.EventStaff;
import com.dmis.mapper.EventStaffMapper;
import com.dmis.service.EventStaffService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
public class EventStaffServiceImpl implements EventStaffService {

    @Autowired
    private EventStaffMapper eventStaffMapper;

    @Override
    public List<EventStaff> findAll() {
        return eventStaffMapper.selectAll();
    }

    @Override
    public EventStaff findById(Map<String, Integer> ids) {
        return eventStaffMapper.selectById(ids);
    }

    @Override
    public List<EventStaff> findByCondition(Map<String, Object> condition) {
        return eventStaffMapper.selectByCondition(condition);
    }

    @Override
    public int save(EventStaff eventStaff) {
        return eventStaffMapper.insert(eventStaff);
    }

    @Override
    public int update(EventStaff eventStaff) {
        return eventStaffMapper.update(eventStaff);
    }

    @Override
    public int delete(Map<String, Integer> ids) {
        return eventStaffMapper.delete(ids);
    }
}
