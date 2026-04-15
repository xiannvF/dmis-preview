package com.dmis;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.mybatis.spring.annotation.MapperScan;

@SpringBootApplication
@MapperScan("com.dmis.mapper")
public class DmisApplication {
    public static void main(String[] args) {
        SpringApplication.run(DmisApplication.class, args);
    }
}