package com.todo.todobackend.service;



import java.time.LocalDate;
import java.util.List;

import org.springframework.stereotype.Service;

import com.todo.todobackend.entity.Todo;
import com.todo.todobackend.repository.TodoRepository;
@Service
public class TodoService {

    private final TodoRepository todoRepository;

    public TodoService(TodoRepository todoRepository) {
        this.todoRepository = todoRepository;
    }

    public List<Todo> getAllTodos() {
        return todoRepository.findAll();
    }

    public Todo saveTodo(Todo todo) {
        return todoRepository.save(todo);
    }

    public void deleteTodo(Long id) {
        todoRepository.deleteById(id);
    }

public Todo updateTodo(Long id, Todo todo) {

    Todo existingTodo = todoRepository.findById(id).orElseThrow();

    existingTodo.setTitle(todo.getTitle());

    if (todo.isCompleted()) {

        if (!existingTodo.isCompleted() || existingTodo.getCompletedAt() == null) {
            existingTodo.setCompletedAt(LocalDate.now());
        }

        existingTodo.setCompleted(true);

    } else {

        existingTodo.setCompleted(false);
        existingTodo.setCompletedAt(null);

    }

    return todoRepository.save(existingTodo);
}

}