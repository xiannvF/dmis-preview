package com.dmis.service.impl;

import com.dmis.entity.Event;
import com.dmis.mapper.EventMapper;
import com.dmis.service.EventService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
public class EventServiceImpl implements EventService {

    @Autowired
    private EventMapper eventMapper;

    @Override
    public List<Event> findAll() {
        return eventMapper.selectAll();
    }

    @Override
    public Event findById(Integer id) {
        return eventMapper.selectById(id);
    }

    @Override
    public List<Event> findByCondition(Map<String, Object> condition) {
        return eventMapper.selectByCondition(condition);
    }

    @Override
    public int save(Event event) {
        return eventMapper.insert(event);
    }

    @Override
    public int update(Event event) {
        return eventMapper.update(event);
    }

    @Override
    public int delete(Integer id) {
        return eventMapper.delete(id);
    }
}
