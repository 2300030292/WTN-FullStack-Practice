package com.wtn.test;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class StudentServiceTest {

    interface StudentRepo {
        Student save(Student s);
        Optional<Student> findById(Long id);
        void deleteById(Long id);
    }

    static class Student {
        Long id; String name;
        Student(Long id, String name) { this.id = id; this.name = name; }
    }

    static class StudentService {
        private final StudentRepo repo;
        StudentService(StudentRepo repo) { this.repo = repo; }
        Student create(Student s) { return repo.save(s); }
        Student get(Long id) { return repo.findById(id).orElseThrow(() -> new RuntimeException("Not found")); }
        void delete(Long id) { repo.deleteById(id); }
    }

    @Mock StudentRepo repo;
    @InjectMocks StudentService service;

    @Test
    void shouldCreateStudent() {
        Student s = new Student(1L, "Aarav");
        when(repo.save(s)).thenReturn(s);
        Student saved = service.create(s);
        assertEquals("Aarav", saved.name);
        verify(repo, times(1)).save(s);
    }

    @Test
    void shouldReturnStudentById() {
        Student s = new Student(1L, "Aarav");
        when(repo.findById(1L)).thenReturn(Optional.of(s));
        assertEquals(1L, service.get(1L).id);
        verify(repo).findById(1L);
    }

    @Test
    void shouldThrowWhenStudentNotFound() {
        when(repo.findById(99L)).thenReturn(Optional.empty());
        assertThrows(RuntimeException.class, () -> service.get(99L));
    }

    @Test
    void shouldDeleteStudent() {
        doNothing().when(repo).deleteById(1L);
        service.delete(1L);
        verify(repo, times(1)).deleteById(1L);
    }
}
