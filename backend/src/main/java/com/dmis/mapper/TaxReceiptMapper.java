package com.dmis.mapper;

import com.dmis.entity.TaxReceipt;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;
import java.util.Map;

@Mapper
public interface TaxReceiptMapper {
    List<TaxReceipt> selectAll();
    TaxReceipt selectById(Integer id);
    List<TaxReceipt> selectByCondition(Map<String, Object> condition);
    int insert(TaxReceipt taxReceipt);
    int update(TaxReceipt taxReceipt);
    int delete(Integer id);
}