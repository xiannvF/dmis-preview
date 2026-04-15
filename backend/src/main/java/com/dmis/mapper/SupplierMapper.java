package com.dmis.mapper;

import com.dmis.entity.Supplier;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;
import java.util.Map;

@Mapper
public interface SupplierMapper {
    List<Supplier> selectAll();
    Supplier selectById(Integer id);
    List<Supplier> selectByCondition(Map<String, Object> condition);
    int insert(Supplier supplier);
    int update(Supplier supplier);
    int delete(Integer id);
}