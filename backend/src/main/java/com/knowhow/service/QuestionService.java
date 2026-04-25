package com.knowhow.service;

import com.knowhow.model.Answer;
import com.knowhow.model.Question;
import com.knowhow.model.Subject;
import com.knowhow.repository.AnswerRepository;
import com.knowhow.repository.QuestionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Random;

@Service
public class QuestionService {

    @Autowired
    private QuestionRepository questionRepository;

    @Autowired
    private AnswerRepository answerRepository;

    public List<Question> getQuestionsBySubject(Subject subject) {
        return questionRepository.findBySubject(subject);
    }

    public Question searchQuestion(String questionText, Subject subject) {
        return questionRepository.findByQuestionIgnoreCaseAndSubject(questionText.trim().toLowerCase(), subject)
                .orElse(null);
    }

    public Question addQuestion(String questionText, Subject subject) {
        String normalized = questionText.trim().toLowerCase();
        if (questionRepository.existsByQuestionIgnoreCase(normalized)) {
            throw new IllegalArgumentException("Question already exists");
        }
        long pqid = 10_000_000L + new Random().nextInt(90_000_000);
        Question q = new Question();
        q.setPqid(pqid);
        q.setQuestion(normalized);
        q.setSubject(subject);
        return questionRepository.save(q);
    }

    public Question addAnswer(Long questionId, String answerText) {
        Question q = questionRepository.findById(questionId)
                .orElseThrow(() -> new IllegalArgumentException("Question not found"));
        Answer answer = new Answer();
        answer.setAnswerText(answerText);
        answer.setQuestion(q);
        answerRepository.save(answer);
        return questionRepository.findById(questionId).orElseThrow();
    }
}
