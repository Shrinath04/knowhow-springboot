package com.knowhow.dto;

import com.knowhow.model.Subject;
import lombok.Data;

import java.util.List;

// ── Auth DTOs ──────────────────────────────────────────────

public class Dtos {

    @Data
    public static class SignupRequest {
        private String name;
        private String email;
        private String password;
    }

    @Data
    public static class LoginRequest {
        private String email;
        private String password;
    }

    @Data
    public static class AuthResponse {
        private boolean success;
        private String message;
        private Long userId;
        private String userName;

        public AuthResponse(boolean success, String message) {
            this.success = success;
            this.message = message;
        }

        public AuthResponse(boolean success, String message, Long userId, String userName) {
            this.success = success;
            this.message = message;
            this.userId = userId;
            this.userName = userName;
        }
    }

    // ── Question DTOs ─────────────────────────────────────────

    @Data
    public static class AddQuestionRequest {
        private String question;
        private Subject subject;
    }

    @Data
    public static class AnswerResponse {
        private Long id;
        private String answerText;

        public AnswerResponse(Long id, String answerText) {
            this.id = id;
            this.answerText = answerText;
        }
    }

    @Data
    public static class QuestionResponse {
        private Long id;
        private Long pqid;
        private String question;
        private Subject subject;
        private List<AnswerResponse> answers;

        public QuestionResponse(Long id, Long pqid, String question, Subject subject, List<AnswerResponse> answers) {
            this.id = id;
            this.pqid = pqid;
            this.question = question;
            this.subject = subject;
            this.answers = answers;
        }
    }

    // ── Answer DTOs ────────────────────────────────────────────

    @Data
    public static class AddAnswerRequest {
        private String answer;
        private Long questionId;
    }
}
