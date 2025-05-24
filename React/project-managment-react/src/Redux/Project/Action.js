import {
  FETCH_PROJECTS_REQUEST,
  FETCH_PROJECTS_SUCCESS,
  FETCH_PROJECTS_FAILURE,
  FETCH_PROJECT_BY_ID_REQUEST,
  FETCH_PROJECT_BY_ID_SUCCESS,
  FETCH_PROJECT_BY_ID_FAILURE,
  CREATE_PROJECT_REQUEST,
  CREATE_PROJECT_SUCCESS,
  CREATE_PROJECT_FAILURE,
  DELETE_PROJECT_REQUEST,
  DELETE_PROJECT_SUCCESS,
  DELETE_PROJECT_FAILURE,
  ACCEPT_INVITATION_REQUEST,
  ACCEPT_INVITATION_SUCCESS,
  ACCEPT_INVITATION_FAILURE,
  INVITE_TO_PROJECT_REQUEST,
  INVITE_TO_PROJECT_SUCCESS,
  INVITE_TO_PROJECT_FAILURE,
  SEARCH_PROJECT_REQUEST,
  SEARCH_PROJECT_SUCCESS,
  SEARCH_PROJECT_FAILURE
} from "./ActionType";

import api from "@/config/api";

// ✅ Fetch all projects
export const fetchProjects = ({ category, tag } = {}) => async (dispatch) => {
  dispatch({ type: FETCH_PROJECTS_REQUEST });
  try {
    const { data } = await api.get("/api/projects", {
      params: { 
        category: category || undefined,
        tag: tag || undefined 
      }
    });
    dispatch({ type: FETCH_PROJECTS_SUCCESS, payload: data });
  } catch (error) {
    dispatch({
      type: FETCH_PROJECTS_FAILURE,
      payload: error.response?.data?.message || error.message
    });
  }
};

// ✅ Search projects
export const searchProjects = (keyword) => async (dispatch) => {
  if (!keyword.trim()) {
    dispatch(fetchProjects({}));
    return;
  }

  dispatch({ type: SEARCH_PROJECT_REQUEST });
  try {
    const { data } = await api.get(`/api/projects/search`, {
      params: { keyword }
    });
    dispatch({ type: SEARCH_PROJECT_SUCCESS, payload: data });
  } catch (error) {
    dispatch({
      type: SEARCH_PROJECT_FAILURE,
      payload: error.response?.data?.message || error.message
    });
  }
};

// ✅ Fetch a project by ID
export const fetchProjectById = (id) => async (dispatch) => {
  dispatch({ type: FETCH_PROJECT_BY_ID_REQUEST });
  try {
    const { data } = await api.get(`/api/projects/${id}`);
    dispatch({ type: FETCH_PROJECT_BY_ID_SUCCESS, payload: data });
  } catch (error) {
    dispatch({
      type: FETCH_PROJECT_BY_ID_FAILURE,
      payload: error.response?.data?.message || error.message
    });
  }
};

// ✅ Create a project
export const createProject = (projectData) => async (dispatch) => {
  dispatch({ type: CREATE_PROJECT_REQUEST });
  try {
    const { data } = await api.post("/api/projects", projectData);
    dispatch({ type: CREATE_PROJECT_SUCCESS, payload: data });
  } catch (error) {
    dispatch({
      type: CREATE_PROJECT_FAILURE,
      payload: error.response?.data?.message || error.message
    });
  }
};

// ✅ Delete a project
export const deleteProject = (projectId) => async (dispatch) => {
  dispatch({ type: DELETE_PROJECT_REQUEST });
  try {
    await api.delete(`/api/projects/${projectId}`);
    dispatch({ type: DELETE_PROJECT_SUCCESS, payload: projectId });
  } catch (error) {
    dispatch({
      type: DELETE_PROJECT_FAILURE,
      payload: error.response?.data?.message || error.message
    });
  }
};

// ✅ Invite someone to project
export const inviteToProject = ({ email, projectId }) => async (dispatch) => {
  dispatch({ type: INVITE_TO_PROJECT_REQUEST });
  try {
    const { data } = await api.post("/api/projects/invite", {
      email,
      projectId,
    });
    dispatch({ type: INVITE_TO_PROJECT_SUCCESS, payload: data });
  } catch (error) {
    dispatch({
      type: INVITE_TO_PROJECT_FAILURE,
      payload: error.response?.data?.message || error.message
    });
  }
};

// ✅ Accept invitation using token from URL
export const acceptInvitation = ({ token, navigate }) => async (dispatch) => {
  dispatch({ type: ACCEPT_INVITATION_REQUEST });
  try {
    const jwt = localStorage.getItem("jwt");

    const { data } = await api.get("/api/projects/accept_invitation", {
      params: { token },
      
    });

    dispatch({ type: ACCEPT_INVITATION_SUCCESS, payload: data });
    navigate("/project/" + data.projectId);
  } catch (error) {
    dispatch({
      type: ACCEPT_INVITATION_FAILURE,
      payload: error.response?.data?.message || error.message
    });
  }
};
