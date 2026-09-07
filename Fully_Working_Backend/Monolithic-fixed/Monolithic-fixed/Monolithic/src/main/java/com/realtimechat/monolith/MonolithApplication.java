package com.realtimechat.monolith;

import org.modelmapper.Conditions;
import org.modelmapper.ModelMapper;
import org.modelmapper.convention.MatchingStrategies;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.domain.EntityScan;
import org.springframework.context.annotation.Bean;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;
import org.springframework.web.client.RestTemplate;

@SpringBootApplication(scanBasePackages = {
    "com.realtimechat.monolith",
    "com.backend",
    "com.chatapp.messageservice"
})
@EntityScan(basePackages = {
    "com.realtimechat.monolith.entity",
    "com.backend.entity",
    "com.chatapp.messageservice.entity"
})
@EnableJpaRepositories(basePackages = {
    "com.realtimechat.monolith.repository",
    "com.backend.repository",
    "com.chatapp.messageservice.repository"
})
public class MonolithApplication {

	public static void main(String[] args) {
		SpringApplication.run(MonolithApplication.class, args);
	}

	@Bean
	public ModelMapper modelMapper() {
		ModelMapper mapper = new ModelMapper();
		mapper.getConfiguration()
		      .setMatchingStrategy(MatchingStrategies.STRICT)
		      .setPropertyCondition(Conditions.isNotNull());
		return mapper;
	}

	@Bean
	public RestTemplate restTemplate() {
		return new RestTemplate();
	}
}
