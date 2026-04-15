package com.dmis.service;

import com.dmis.entity.Event;

import java.util.List;
import java.util.Map;

public interface EventService {
    List<Event> findAll();
    Event findById(Integer id);
    List<Event> findByCondition(Map<String, Object> condition);
    int save(Event event);
    int update(Event event);
    int delete(Integer id);
}
