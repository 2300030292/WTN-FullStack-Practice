package com.wtn.jpaadv.repository;

import com.wtn.jpaadv.entity.StudentAdv;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface StudentAdvRepository extends JpaRepository<StudentAdv, Long> {
    Page<StudentAdv> findByDepartment_Name(String deptName, Pageable pageable);

    @Query("SELECT s FROM StudentAdv s WHERE s.marks >= :minMarks ORDER BY s.marks DESC")
    List<StudentAdv> findTopScorers(@Param("minMarks") Double minMarks);

    @Query("SELECT s FROM StudentAdv s WHERE LOWER(s.studentName) LIKE LOWER(CONCAT('%', :kw, '%'))")
    List<StudentAdv> searchByName(@Param("kw") String keyword);
}