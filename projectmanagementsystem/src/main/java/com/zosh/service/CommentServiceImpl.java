package com.zosh.service;

import com.zosh.Model.Comment;
import com.zosh.Model.Issue;
import com.zosh.Model.User;
import com.zosh.Repository.CommentRepository;
import com.zosh.Repository.IssueRepository;
import com.zosh.Repository.UserRepository;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import javax.swing.text.html.Option;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class CommentServiceImpl implements CommentService{

    @Autowired
    private CommentRepository commentRepository ;

    @Autowired
    private IssueRepository issueRepository ;

    @Autowired
    private UserRepository userRepository ;

    @Override
    public Comment createComment(Long issueId, Long userId, String content) throws Exception {
        Optional<Issue> issueOptional = issueRepository.findById(issueId);
        Optional<User> userOptional = userRepository.findById(userId);

        if(issueOptional.isEmpty()){
           throw new Exception("issue is not found"+issueOptional);
        }

        if(userOptional.isEmpty()){
            throw new Exception("user is not found"+userOptional);
        }

        Issue issue = issueOptional.get();
        User user = userOptional.get();

        Comment comment = new Comment();
        comment.setContent(content);
        comment.setUser(user);
        comment.setIssue(issue);
        comment.setCreateDateTime(LocalDateTime.now());

        Comment saveComment = commentRepository.save(comment);
        issue.getComments().add(saveComment);
        return saveComment;
    }

    @Override
    public void deleteComment(Long commentId, Long userId) throws Exception{
        Optional<Comment> commentIdOptional = commentRepository.findById(commentId);
        Optional<User> userIdOptional = userRepository.findById(userId);

        if (commentIdOptional.isEmpty()){
               throw new Exception("Comment not found with id"+commentId);
        }
        if (userIdOptional.isEmpty()){
             throw new Exception("User not found with id"+userId);
        }

        Comment comment = commentIdOptional.get();
        User user = userIdOptional.get();

        if(comment.getUser().equals(user)){
            commentRepository.delete(comment);
        }else {
            throw new Exception("User does not have permission to delete this comment!");
        }

    }

    @Override
    public List<Comment> findCommentByIssueId(Long issueId) {
        return commentRepository.findByIssueId(issueId);
    }
}
