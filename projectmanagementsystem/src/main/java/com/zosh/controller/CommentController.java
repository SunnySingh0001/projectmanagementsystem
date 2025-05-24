package com.zosh.controller;

import com.zosh.Model.Comment;
import com.zosh.Model.User;
import com.zosh.request.CommentRequest;
import com.zosh.response.MessageResponse;
import com.zosh.service.CommentService;
import com.zosh.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/comments")
public class CommentController {

    @Autowired
    private CommentService commentService ;

    @Autowired
    private UserService userService ;

    @PostMapping
    public ResponseEntity<Comment> createComment(
            @RequestBody CommentRequest request ,
            @RequestHeader("Authorization") String jwt
            ) throws Exception{
      User user = userService.findUserProfileByJwt(jwt);
      Comment createComment = commentService.createComment(
              request.getIssueId(),
              user.getId(),
              request.getContent());
      return new ResponseEntity<>(createComment,HttpStatus.CREATED);
    }

    @DeleteMapping("/{commentId}")
    public ResponseEntity<MessageResponse> deleteComment(
            @PathVariable Long commentId ,
            @RequestHeader("Authorization") String jwt
    ) throws Exception{
       User user = userService.findUserProfileByJwt(jwt);
       commentService.deleteComment(commentId , user.getId());
       MessageResponse res = new MessageResponse();
       res.setMessage("comment delete successfully");
       return new ResponseEntity<>(res , HttpStatus.OK);
    }

    @GetMapping("/{issueId}")
public ResponseEntity<List<Comment>> getCommentsByIssueId(@PathVariable Long issueId){
     List<Comment> comments = commentService.findCommentByIssueId(issueId);
     return new ResponseEntity<>(comments , HttpStatus.OK);
}

}
