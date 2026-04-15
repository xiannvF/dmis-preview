package com.dmis.service.impl;

import com.dmis.entity.Supplier;
import com.dmis.mapper.SupplierMapper;
import com.dmis.service.SupplierService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
public class SupplierServiceImpl implements SupplierService {

    @Autowired
    private SupplierMapper supplierMapper;

    @Override
    public List<Supplier> findAll() {
        return supplierMapper.selectAll();
    }

    @Override
    public Supplier findById(Integer id) {
        return supplierMapper.selectById(id);
    }

    @Override
    public List<Supplier> findByCondition(Map<String, Object> condition) {
        return supplierMapper.selectByCondition(condition);
    }

    @Override
    public int save(Supplier supplier) {
        return supplierMapper.insert(supplier);
    }

    @Override
    public int update(Supplier supplier) {
        return supplierMapper.update(supplier);
    }

    @Override
    public int delete(Integer id) {
        return supplierMapper.delete(id);
    }
}
