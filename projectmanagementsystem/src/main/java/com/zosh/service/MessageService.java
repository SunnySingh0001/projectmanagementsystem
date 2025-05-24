package com.zosh.service;

import com.zosh.Model.Message;

import java.util.List;

public interface MessageService {

    Message sendMessage(Long senderId , Long messageId , String content) throws Exception ;

    List<Message> getMessageByProjectId(Long projectId) throws Exception ;
}
