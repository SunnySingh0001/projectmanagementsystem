import * as actionTypes from './ActionType';

const initialState = {
  issues: [],
  issueDetails: null, // ✅ added
  comments: [],
  loading: false,
  error: null,
};

const issueReducer = (state = initialState, action) => {
  switch (action.type) {
    case actionTypes.FETCH_ISSUES_REQUEST:
    case actionTypes.FETCH_ISSUES_BY_ID_REQUEST:
    case actionTypes.CREATE_ISSUE_REQUEST:
    case actionTypes.UPDATE_ISSUE_REQUEST:
    case actionTypes.UPDATE_ISSUE_STATUS_REQUEST:
    case actionTypes.DELETE_ISSUE_REQUEST:
    case actionTypes.ASSIGNED_ISSUE_TO_USER_REQUEST:
    case actionTypes.FETCH_COMMENTS_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
      };

    case actionTypes.FETCH_ISSUES_SUCCESS:
      return {
        ...state,
        loading: false,
        issues: action.issues,
      };

    case actionTypes.FETCH_ISSUES_BY_ID_SUCCESS: // ✅ fix here
      return {
        ...state,
        loading: false,
        issueDetails: action.issue, // ✅ updated key
      };

    case actionTypes.CREATE_ISSUE_SUCCESS:
    case actionTypes.UPDATE_ISSUE_SUCCESS:
    case actionTypes.UPDATE_ISSUE_STATUS_SUCCESS:
    case actionTypes.ASSIGNED_ISSUE_TO_USER_SUCCESS:
      return {
        ...state,
        loading: false,
        issues: state.issues.map(issue =>
          issue.id === action.issue.id ? action.issue : issue
        ),
      };

    case actionTypes.DELETE_ISSUE_SUCCESS:
      return {
        ...state,
        loading: false,
        issues: state.issues.filter(issue => issue.id !== action.id),
      };

    case actionTypes.FETCH_COMMENTS_SUCCESS:
      return {
        ...state,
        loading: false,
        comments: action.comments,
      };

    case actionTypes.FETCH_ISSUES_FAILURE:
    case actionTypes.FETCH_ISSUES_BY_ID_FAILURE:
    case actionTypes.CREATE_ISSUE_FAILURE:
    case actionTypes.UPDATE_ISSUE_FAILURE:
    case actionTypes.UPDATE_ISSUE_STATUS_FAILURE:
    case actionTypes.DELETE_ISSUE_FAILURE:
    case actionTypes.ASSIGNED_ISSUE_TO_USER_FAILURE:
    case actionTypes.FETCH_COMMENTS_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.error,
      };

    default:
      return state;
  }
};

export default issueReducer;
