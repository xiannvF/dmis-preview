package com.dmis.service;

import com.dmis.entity.Supplier;

import java.util.List;
import java.util.Map;

public interface SupplierService {
    List<Supplier> findAll();
    Supplier findById(Integer id);
    List<Supplier> findByCondition(Map<String, Object> condition);
    int save(Supplier supplier);
    int update(Supplier supplier);
    int delete(Integer id);
}
