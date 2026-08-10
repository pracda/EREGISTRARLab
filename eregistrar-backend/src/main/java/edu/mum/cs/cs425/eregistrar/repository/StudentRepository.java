package edu.mum.cs.cs425.eregistrar.repository;

import edu.mum.cs.cs425.eregistrar.model.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface StudentRepository extends JpaRepository<Student, Long> {

    @Query("select s from Student s where " +
           "lower(s.studentNumber) like lower(concat('%', :kw, '%')) or " +
           "lower(s.firstName) like lower(concat('%', :kw, '%')) or " +
           "lower(s.lastName) like lower(concat('%', :kw, '%'))")
    List<Student> search(@Param("kw") String keyword);
}
