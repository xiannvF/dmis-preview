package com.dmis.mapper;

import com.dmis.entity.Staff;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;
import java.util.Map;

@Mapper
public interface StaffMapper {
    List<Staff> selectAll();
    Staff selectById(Integer id);
    List<Staff> selectByCondition(Map<String, Object> condition);
    int insert(Staff staff);
    int update(Staff staff);
    int delete(Integer id);
}