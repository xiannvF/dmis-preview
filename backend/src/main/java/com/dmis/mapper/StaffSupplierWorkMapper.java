package com.dmis.mapper;

import com.dmis.entity.StaffSupplierWork;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;
import java.util.Map;

@Mapper
public interface StaffSupplierWorkMapper {
    List<StaffSupplierWork> selectAll();
    StaffSupplierWork selectById(Map<String, Integer> ids);
    List<StaffSupplierWork> selectByCondition(Map<String, Object> condition);
    int insert(StaffSupplierWork staffSupplierWork);
    int delete(Map<String, Integer> ids);
    int deleteByStaffId(Integer staffId);
}
