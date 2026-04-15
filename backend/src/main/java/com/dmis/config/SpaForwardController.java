package com.dmis.config;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class SpaForwardController {

    @GetMapping(value = {"/", "/login", "/register", "/dashboard", "/filter", "/reports", "/users", "/visualized-data"})
    public String forwardKnownRoutes() {
        return "forward:/index.html";
    }
}
