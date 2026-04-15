package com.dmis.service.impl;

import com.dmis.entity.TaxReceipt;
import com.dmis.mapper.TaxReceiptMapper;
import com.dmis.service.TaxReceiptService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
public class TaxReceiptServiceImpl implements TaxReceiptService {

    @Autowired
    private TaxReceiptMapper taxReceiptMapper;

    @Override
    public List<TaxReceipt> findAll() {
        return taxReceiptMapper.selectAll();
    }

    @Override
    public TaxReceipt findById(Integer id) {
        return taxReceiptMapper.selectById(id);
    }

    @Override
    public List<TaxReceipt> findByCondition(Map<String, Object> condition) {
        return taxReceiptMapper.selectByCondition(condition);
    }

    @Override
    public int save(TaxReceipt taxReceipt) {
        return taxReceiptMapper.insert(taxReceipt);
    }

    @Override
    public int update(TaxReceipt taxReceipt) {
        return taxReceiptMapper.update(taxReceipt);
    }

    @Override
    public int delete(Integer id) {
        return taxReceiptMapper.delete(id);
    }
}
