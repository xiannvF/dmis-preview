package com.dmis.mapper;

import com.dmis.entity.Gift;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;
import java.util.Map;

@Mapper
public interface GiftMapper {
    List<Gift> selectAll();
    Gift selectById(Integer id);
    List<Gift> selectByCondition(Map<String, Object> condition);
    int insert(Gift gift);
    int update(Gift gift);
    int delete(Integer id);
}