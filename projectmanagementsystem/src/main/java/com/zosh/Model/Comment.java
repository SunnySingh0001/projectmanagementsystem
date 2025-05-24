package com.zosh.Model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Entity


@Data
public class Comment {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Long id;

    private String content;
    private LocalDateTime createDateTime;

    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false) // Foreign key reference for User
    private User user;

    @ManyToOne
    @JoinColumn(name = "issue_id", nullable = false) // Foreign key reference for Issue
    private Issue issue;

    public Comment() {
        this.createDateTime = LocalDateTime.now(); // You can initialize default values if needed
    }

    public Comment(Long id, String content, LocalDateTime createDateTime, User user, Issue issue) {
        this.id = id;
        this.content = content;
        this.createDateTime = createDateTime;
        this.user = user;
        this.issue = issue;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getContent() {
        return content;
    }

    public void setContent(String content) {
        this.content = content;
    }

    public LocalDateTime getCreateDateTime() {
        return createDateTime;
    }

    public void setCreateDateTime(LocalDateTime createDateTime) {
        this.createDateTime = createDateTime;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public Issue getIssue() {
        return issue;
    }

    public void setIssue(Issue issue) {
        this.issue = issue;
    }
}
