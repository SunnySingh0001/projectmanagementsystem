package com.zosh.service;

import com.zosh.Model.Issue;
import com.zosh.Model.User;
import com.zosh.request.IssueRequest;
import jdk.jshell.spi.ExecutionControl;

import javax.crypto.spec.OAEPParameterSpec;
import java.util.List;
import java.util.Optional;

public interface IssueService {

    Issue getIssueById(Long issueId) throws Exception;

    List<Issue> getIssueByProjectId(Long projectId) throws Exception ;

    Issue createIssue(IssueRequest issue , User user) throws Exception ;

    void deleteIssue(Long issueId , Long userId) throws Exception;

    Issue addUserToIssue(Long issueId , Long userId) throws Exception ;

    Issue updateStatus(Long issueId , String status) throws Exception ;
}
