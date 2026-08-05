package com.todo.todobackend.service;

import com.todo.todobackend.entity.Todo;
import com.todo.todobackend.repository.TodoRepository;
import org.springframework.stereotype.Service;

import java.util.List;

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
        System.out.println("Service called: " + id + " " + todo.isCompleted());

        Todo existingTodo = todoRepository.findById(id).orElseThrow();

        existingTodo.setTitle(todo.getTitle());
        existingTodo.setCompleted(todo.isCompleted());

        System.out.println("Before save: " + existingTodo.isCompleted());


        return todoRepository.save(existingTodo);

    }
}