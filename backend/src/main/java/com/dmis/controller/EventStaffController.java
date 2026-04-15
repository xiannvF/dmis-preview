package com.dmis.controller;

import com.dmis.entity.EventStaff;
import com.dmis.service.EventStaffService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/event-staff")
public class EventStaffController {

    @Autowired
    private EventStaffService eventStaffService;

    @GetMapping
    public List<EventStaff> getAllEventStaff() {
        return eventStaffService.findAll();
    }

    @GetMapping("/{eventId}/{staffId}")
    public EventStaff getEventStaffById(@PathVariable Integer eventId, @PathVariable Integer staffId) {
        Map<String, Integer> ids = new HashMap<>();
        ids.put("eventId", eventId);
        ids.put("staffId", staffId);
        return eventStaffService.findById(ids);
    }

    @PostMapping("/search")
    public List<EventStaff> searchEventStaff(@RequestBody Map<String, Object> condition) {
        return eventStaffService.findByCondition(condition);
    }

    @PostMapping
    public int createEventStaff(@RequestBody EventStaff eventStaff) {
        return eventStaffService.save(eventStaff);
    }

    @PutMapping
    public int updateEventStaff(@RequestBody EventStaff eventStaff) {
        return eventStaffService.update(eventStaff);
    }

    @DeleteMapping("/{eventId}/{staffId}")
    public int deleteEventStaff(@PathVariable Integer eventId, @PathVariable Integer staffId) {
        Map<String, Integer> ids = new HashMap<>();
        ids.put("eventId", eventId);
        ids.put("staffId", staffId);
        return eventStaffService.delete(ids);
    }
}
