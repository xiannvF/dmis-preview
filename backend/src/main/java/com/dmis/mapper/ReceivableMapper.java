package com.dmis.mapper;

import com.dmis.entity.Receivable;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;
import java.util.Map;

@Mapper
public interface ReceivableMapper {
    List<Receivable> selectAll();
    Receivable selectById(Integer id);
    List<Receivable> selectByCondition(Map<String, Object> condition);
    int insert(Receivable receivable);
    int update(Receivable receivable);
    int delete(Integer id);
}