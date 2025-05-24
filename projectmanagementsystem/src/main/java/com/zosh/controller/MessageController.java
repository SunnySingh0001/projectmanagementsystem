package com.zosh.controller;

import com.zosh.Model.Chat;
import com.zosh.Model.Message;
import com.zosh.Model.User;
import com.zosh.request.CreteMessageRequest;
import com.zosh.service.MessageService;
import com.zosh.service.ProjectService;
import com.zosh.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/message")
public class MessageController {

    @Autowired
    private UserService userService;

    @Autowired
    private ProjectService projectService;

    @Autowired
    private MessageService messageService;

    @PostMapping("/send")
    public ResponseEntity<Message> sendMessage(@RequestBody CreteMessageRequest request) throws Exception {
        User user = userService.findUserById(request.getSenderId());
        if (user == null) throw new Exception("User not found with id " + request.getSenderId());

        Chat chat = projectService.getProjectById(request.getProjectId()).getChat();
        if (chat == null) throw new Exception("Chat not found");

        Message sendMessage = messageService.sendMessage(
                request.getSenderId(),
                request.getProjectId(),
                request.getContent()
        );

        return ResponseEntity.ok(sendMessage);
    }

    @GetMapping("/chat/{projectId}")
    private ResponseEntity<List<Message>> getMessagesByChatId(@PathVariable Long projectId) throws Exception {
        List<Message> messages = messageService.getMessageByProjectId(projectId);
        return ResponseEntity.ok(messages);
    }
}
