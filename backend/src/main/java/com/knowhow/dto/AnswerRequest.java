package com.knowhow.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class AnswerRequest {
    @NotBlank private String answer;
    private Long questionId;
}
