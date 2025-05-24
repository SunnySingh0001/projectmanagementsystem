import api from "@/config/api";
import * as actionType from "./ActionType";

export const sendMessage = (messageData) => {
    return async (dispatch) => {
        dispatch({ type: actionType.SEND_MESSAGE_REQUEST });
        try {
            const response = await api.post("/api/message/send", messageData);
            dispatch({
                type: actionType.SEND_MESSAGE_SUCCESS,
                message: response.data,
            });
            console.log("message sent", response.data);
        } catch (error) {
            console.log(error);
            dispatch({
                type: actionType.SEND_MESSAGE_FAILURE,
                error: error.message,
            });
        }
    };
};

export const fetchChatByProject = (projectId) => {
    return async (dispatch) => {
        dispatch({ type: actionType.FETCH_CHAT_BY_PROJECT_REQUEST });
        try {
            const response = await api.get(`/api/projects/${projectId}/chat`);
            console.log("fetch chat", response.data);
            dispatch({
                type: actionType.FETCH_CHAT_BY_PROJECT_SUCCESS,
                chat: response.data,
            });
        } catch (error) {
            console.log("error --", error);
            dispatch({
                type: actionType.FETCH_CHAT_BY_PROJECT_FAILURE,
                error: error.message,
            });
        }
    };
};

export const fetchChatMessages = (chatId) => {
    return async (dispatch) => {
        dispatch({ type: actionType.FETCH_CHAT_MESSAGES_REQUEST });
        try {
            const response = await api.get(`/api/message/chat/${chatId}`); // corrected endpoint
            console.log("fetch messages", response.data);
            dispatch({
                type: actionType.FETCH_CHAT_MESSAGES_SUCCESS,
                chatId,
                messages: response.data,
            });
        } catch (error) {
            console.log("error --", error);
            dispatch({
                type: actionType.FETCH_CHAT_MESSAGES_FAILURE,
                error: error.message,
            });
        }
    };
};
