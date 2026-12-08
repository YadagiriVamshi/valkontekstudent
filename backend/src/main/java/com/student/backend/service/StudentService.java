package com.student.backend.service;

import com.student.backend.model.Student;
import com.student.backend.repo.StudentRepository;

import org.springframework.stereotype.Service;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Locale;

@Service
public class StudentService {

    private final StudentRepository studentRepository;

    // Constructor Dependency Injection
    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    // CREATE STUDENT
    public Student addStudent(Student student) {

        normalizeStudent(student);

        if (studentRepository.existsByEmailIgnoreCase(
                student.getEmail())) {

            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Email already exists"
            );
        }

        // MongoDB generates the ID
        student.setId(null);

        return studentRepository.save(student);
    }

    // GET ALL STUDENTS
    public List<Student> getAllStudents() {

        return studentRepository.findAll();
    }

    // GET STUDENT BY ID
    public Student getStudentById(String id) {

        return studentRepository.findById(id)
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "Student not found with ID: " + id
                        )
                );
    }

    // UPDATE STUDENT
    public Student updateStudent(String id, Student student) {

        Student existingStudent = getStudentById(id);

        normalizeStudent(student);

        if (studentRepository.existsByEmailIgnoreCaseAndIdNot(
                student.getEmail(), id)) {

            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Email already exists"
            );
        }

        existingStudent.setName(student.getName());
        existingStudent.setEmail(student.getEmail());
        existingStudent.setCourse(student.getCourse());
        existingStudent.setAge(student.getAge());

        return studentRepository.save(existingStudent);
    }

    // DELETE STUDENT
    public void deleteStudent(String id) {

        Student student = getStudentById(id);

        studentRepository.delete(student);
    }

    // Normalize input data
    private void normalizeStudent(Student student) {

        student.setName(student.getName().trim());

        student.setEmail(
                student.getEmail().trim()
                        .toLowerCase(Locale.ROOT)
        );

        student.setCourse(student.getCourse().trim());
    }
}