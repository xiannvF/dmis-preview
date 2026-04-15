package com.dmis.mapper;

import com.dmis.entity.Feedback;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;
import java.util.Map;

@Mapper
public interface FeedbackMapper {
    List<Feedback> selectAll();
    Feedback selectById(Integer id);
    List<Feedback> selectByCondition(Map<String, Object> condition);
    int insert(Feedback feedback);
    int update(Feedback feedback);
    int delete(Integer id);
}