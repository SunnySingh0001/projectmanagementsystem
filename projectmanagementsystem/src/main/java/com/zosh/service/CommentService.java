package com.zosh.service;

import com.zosh.Model.Comment;
import jdk.dynalink.linker.LinkerServices;

import java.util.List;

public interface CommentService {
    Comment createComment(Long issueId ,  Long userId , String comment ) throws Exception ;

    void deleteComment( Long commentId , Long userId ) throws Exception;

    List<Comment> findCommentByIssueId(Long issueId) ;
}
