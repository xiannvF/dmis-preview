package com.dmis.mapper;

import com.dmis.entity.Inventory;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;
import java.util.Map;

@Mapper
public interface InventoryMapper {
    List<Inventory> selectAll();
    Inventory selectById(Integer id);
    List<Inventory> selectByCondition(Map<String, Object> condition);
    int insert(Inventory inventory);
    int update(Inventory inventory);
    int delete(Integer id);
}