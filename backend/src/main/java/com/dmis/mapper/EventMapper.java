package com.dmis.mapper;

import com.dmis.entity.Event;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;
import java.util.Map;

@Mapper
public interface EventMapper {
    List<Event> selectAll();
    Event selectById(Integer id);
    List<Event> selectByCondition(Map<String, Object> condition);
    int insert(Event event);
    int update(Event event);
    int delete(Integer id);
}