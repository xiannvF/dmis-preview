package com.dmis.controller;

import com.dmis.entity.TaxReceipt;
import com.dmis.service.TaxReceiptService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/tax-receipts")
public class TaxReceiptController {

    @Autowired
    private TaxReceiptService taxReceiptService;

    @GetMapping
    public List<TaxReceipt> getAllTaxReceipts() {
        return taxReceiptService.findAll();
    }

    @GetMapping("/{id}")
    public TaxReceipt getTaxReceiptById(@PathVariable Integer id) {
        return taxReceiptService.findById(id);
    }

    @PostMapping("/search")
    public List<TaxReceipt> searchTaxReceipts(@RequestBody Map<String, Object> condition) {
        return taxReceiptService.findByCondition(condition);
    }

    @PostMapping
    public int createTaxReceipt(@RequestBody TaxReceipt taxReceipt) {
        return taxReceiptService.save(taxReceipt);
    }

    @PutMapping
    public int updateTaxReceipt(@RequestBody TaxReceipt taxReceipt) {
        return taxReceiptService.update(taxReceipt);
    }

    @DeleteMapping("/{id}")
    public int deleteTaxReceipt(@PathVariable Integer id) {
        return taxReceiptService.delete(id);
    }
}
