package com.skillfusion.security;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

import java.nio.file.Paths;

@Configuration
public class WebMvcConfig implements WebMvcConfigurer {
    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        String dirName = "uploads";
        String uploadPath = Paths.get(dirName).toAbsolutePath().toUri().toString();
        
        registry.addResourceHandler("/api/files/**")
                .addResourceLocations(uploadPath);
    }
}
