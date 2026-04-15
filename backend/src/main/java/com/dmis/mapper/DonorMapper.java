package com.dmis.mapper;

import com.dmis.entity.Donor;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;
import java.util.Map;

@Mapper
public interface DonorMapper {
    List<Donor> selectAll();
    Donor selectById(Integer id);
    List<Donor> selectByCondition(Map<String, Object> condition);
    int insert(Donor donor);
    int update(Donor donor);
    int delete(Integer id);
}