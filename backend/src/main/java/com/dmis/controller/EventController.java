package com.dmis.controller;

import com.dmis.entity.Event;
import com.dmis.service.EventService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/events")
public class EventController {

    @Autowired
    private EventService eventService;

    @GetMapping
    public List<Event> getAllEvents() {
        return eventService.findAll();
    }

    @GetMapping("/{id}")
    public Event getEventById(@PathVariable Integer id) {
        return eventService.findById(id);
    }

    @PostMapping("/search")
    public List<Event> searchEvents(@RequestBody Map<String, Object> condition) {
        return eventService.findByCondition(condition);
    }

    @PostMapping
    public int createEvent(@RequestBody Event event) {
        return eventService.save(event);
    }

    @PutMapping
    public int updateEvent(@RequestBody Event event) {
        return eventService.update(event);
    }

    @DeleteMapping("/{id}")
    public int deleteEvent(@PathVariable Integer id) {
        return eventService.delete(id);
    }
}
