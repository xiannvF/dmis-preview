package com.dmis.mapper;

import com.dmis.entity.Payable;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;
import java.util.Map;

@Mapper
public interface PayableMapper {
    List<Payable> selectAll();
    Payable selectById(Integer id);
    List<Payable> selectByCondition(Map<String, Object> condition);
    int insert(Payable payable);
    int update(Payable payable);
    int delete(Integer id);
}