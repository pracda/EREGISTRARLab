package edu.mum.cs.cs425.eregistrar.config;

import edu.mum.cs.cs425.eregistrar.model.Student;
import edu.mum.cs.cs425.eregistrar.repository.StudentRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.time.LocalDate;

/** Seeds a few sample students the first time the app runs (only if the table is empty). */
@Component
public class DataSeeder implements CommandLineRunner {

    private final StudentRepository repository;

    public DataSeeder(StudentRepository repository) {
        this.repository = repository;
    }

    @Override
    public void run(String... args) {
        if (repository.count() > 0) {
            return;
        }
        repository.save(new Student("000-61-0001", "Anna", "Lynn", "Smith",
                3.45, LocalDate.of(2019, 5, 24), false));
        repository.save(new Student("000-61-0002", "Bob", null, "Galverston",
                2.87, LocalDate.of(2020, 1, 12), true));
        repository.save(new Student("000-61-0003", "Erica", "Marie", "Johnson",
                3.92, LocalDate.of(2018, 9, 3), false));
    }
}
