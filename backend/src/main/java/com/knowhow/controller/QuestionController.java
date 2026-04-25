package com.knowhow.controller;

import com.knowhow.dto.AnswerRequest;
import com.knowhow.dto.ApiResponse;
import com.knowhow.dto.QuestionRequest;
import com.knowhow.model.Question;
import com.knowhow.model.Subject;
import com.knowhow.service.QuestionService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/questions")
public class QuestionController {

    @Autowired
    private QuestionService questionService;

    /** GET all questions for a subject */
    @GetMapping("/{subject}")
    public ResponseEntity<ApiResponse<List<Question>>> getQuestions(@PathVariable String subject) {
        try {
            Subject sub = Subject.valueOf(subject.toUpperCase());
            List<Question> questions = questionService.getQuestionsBySubject(sub);
            return ResponseEntity.ok(ApiResponse.ok(questions));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(ApiResponse.error("Invalid subject: " + subject));
        }
    }

    /** POST search a specific question within a subject */
    @PostMapping("/{subject}/search")
    public ResponseEntity<ApiResponse<Question>> searchQuestion(
            @PathVariable String subject,
            @RequestBody QuestionRequest req) {
        try {
            Subject sub = Subject.valueOf(subject.toUpperCase());
            Question q = questionService.searchQuestion(req.getQuestion(), sub);
            if (q == null) return ResponseEntity.ok(ApiResponse.error("Question not found"));
            return ResponseEntity.ok(ApiResponse.ok(q));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    /** POST add a new question */
    @PostMapping("/{subject}")
    public ResponseEntity<ApiResponse<Question>> addQuestion(
            @PathVariable String subject,
            @Valid @RequestBody QuestionRequest req) {
        try {
            Subject sub = Subject.valueOf(subject.toUpperCase());
            Question q = questionService.addQuestion(req.getQuestion(), sub);
            return ResponseEntity.ok(ApiResponse.ok("Question added", q));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    /** POST add an answer to a question */
    @PostMapping("/answers")
    public ResponseEntity<ApiResponse<Question>> addAnswer(@Valid @RequestBody AnswerRequest req) {
        try {
            Question q = questionService.addAnswer(req.getQuestionId(), req.getAnswer());
            return ResponseEntity.ok(ApiResponse.ok("Answer added", q));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }
}
