package com.wtn.jpaadv.repository;

import com.wtn.jpaadv.entity.Department;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DepartmentRepository extends JpaRepository<Department, Long> {
}