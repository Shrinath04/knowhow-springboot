package com.knowhow.repository;

import com.knowhow.model.Question;
import com.knowhow.model.Subject;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface QuestionRepository extends JpaRepository<Question, Long> {
    List<Question> findBySubject(Subject subject);
    Optional<Question> findByQuestionIgnoreCaseAndSubject(String question, Subject subject);
    Optional<Question> findByPqid(Long pqid);
    boolean existsByQuestionIgnoreCase(String question);
}
