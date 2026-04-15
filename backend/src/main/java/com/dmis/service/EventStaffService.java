package com.dmis.service;

import com.dmis.entity.EventStaff;

import java.util.List;
import java.util.Map;

public interface EventStaffService {
    List<EventStaff> findAll();
    EventStaff findById(Map<String, Integer> ids);
    List<EventStaff> findByCondition(Map<String, Object> condition);
    int save(EventStaff eventStaff);
    int update(EventStaff eventStaff);
    int delete(Map<String, Integer> ids);
}
