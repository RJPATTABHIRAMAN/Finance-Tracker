package com.finance.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI customOpenAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("Finance Tracker API")
                        .description("Personal Finance Tracker REST API — Manage transactions, categories, and dashboard analytics.")
                        .version("1.0.0")
                        .contact(new Contact()
                                .name("Finance Tracker")
                                .email("support@financetracker.com")));
    }
}
