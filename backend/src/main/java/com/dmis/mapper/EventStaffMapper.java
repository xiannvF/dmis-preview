package com.dmis.mapper;

import com.dmis.entity.EventStaff;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;
import java.util.Map;

@Mapper
public interface EventStaffMapper {
    List<EventStaff> selectAll();
    EventStaff selectById(Map<String, Integer> ids);
    List<EventStaff> selectByCondition(Map<String, Object> condition);
    int insert(EventStaff eventStaff);
    int update(EventStaff eventStaff);
    int delete(Map<String, Integer> ids);
}