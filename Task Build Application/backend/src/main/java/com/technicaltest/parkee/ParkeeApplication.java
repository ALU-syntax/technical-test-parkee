package com.technicaltest.parkee;

import com.technicaltest.parkee.config.FileStorageProperties;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.properties.EnableConfigurationProperties;

@SpringBootApplication
@EnableConfigurationProperties(FileStorageProperties.class)
public class ParkeeApplication {

	public static void main(String[] args) {
		SpringApplication.run(ParkeeApplication.class, args);
	}

}
