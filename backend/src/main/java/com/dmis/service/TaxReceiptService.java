package com.dmis.service;

import com.dmis.entity.TaxReceipt;

import java.util.List;
import java.util.Map;

public interface TaxReceiptService {
    List<TaxReceipt> findAll();
    TaxReceipt findById(Integer id);
    List<TaxReceipt> findByCondition(Map<String, Object> condition);
    int save(TaxReceipt taxReceipt);
    int update(TaxReceipt taxReceipt);
    int delete(Integer id);
}
