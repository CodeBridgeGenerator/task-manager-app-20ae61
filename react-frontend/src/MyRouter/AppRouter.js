import React from 'react';
import { Route, Routes } from 'react-router-dom';
import { connect } from 'react-redux';
import ProtectedRoute from './ProtectedRoute';

import SingleTasksPage from "../components/app_components/TasksPage/SingleTasksPage";
import TaskProjectLayoutPage from "../components/app_components/TasksPage/TaskProjectLayoutPage";
import SingleTeamsPage from "../components/app_components/TeamsPage/SingleTeamsPage";
import TeamProjectLayoutPage from "../components/app_components/TeamsPage/TeamProjectLayoutPage";
import SingleSubtasksPage from "../components/app_components/SubtasksPage/SingleSubtasksPage";
import SubtaskProjectLayoutPage from "../components/app_components/SubtasksPage/SubtaskProjectLayoutPage";
import SingleCommentsPage from "../components/app_components/CommentsPage/SingleCommentsPage";
import CommentProjectLayoutPage from "../components/app_components/CommentsPage/CommentProjectLayoutPage";
import SingleAttachmentsPage from "../components/app_components/AttachmentsPage/SingleAttachmentsPage";
import AttachmentProjectLayoutPage from "../components/app_components/AttachmentsPage/AttachmentProjectLayoutPage";
import SingleNotificationsPage from "../components/app_components/NotificationsPage/SingleNotificationsPage";
import NotificationProjectLayoutPage from "../components/app_components/NotificationsPage/NotificationProjectLayoutPage";
import SingleActivityLogsPage from "../components/app_components/ActivityLogsPage/SingleActivityLogsPage";
import ActivityLogProjectLayoutPage from "../components/app_components/ActivityLogsPage/ActivityLogProjectLayoutPage";
//  ~cb-add-import~

const AppRouter = () => {
    return (
        <Routes>
            {/* ~cb-add-unprotected-route~ */}
<Route path="/tasks/:singleTasksId" exact element={<SingleTasksPage />} />
<Route path="/tasks" exact element={<TaskProjectLayoutPage />} />
<Route path="/teams/:singleTeamsId" exact element={<SingleTeamsPage />} />
<Route path="/teams" exact element={<TeamProjectLayoutPage />} />
<Route path="/subtasks/:singleSubtasksId" exact element={<SingleSubtasksPage />} />
<Route path="/subtasks" exact element={<SubtaskProjectLayoutPage />} />
<Route path="/comments/:singleCommentsId" exact element={<SingleCommentsPage />} />
<Route path="/comments" exact element={<CommentProjectLayoutPage />} />
<Route path="/attachments/:singleAttachmentsId" exact element={<SingleAttachmentsPage />} />
<Route path="/attachments" exact element={<AttachmentProjectLayoutPage />} />
<Route path="/notifications/:singleNotificationsId" exact element={<SingleNotificationsPage />} />
<Route path="/notifications" exact element={<NotificationProjectLayoutPage />} />
<Route path="/activityLogs/:singleActivityLogsId" exact element={<SingleActivityLogsPage />} />
<Route path="/activityLogs" exact element={<ActivityLogProjectLayoutPage />} />
            <Route element={<ProtectedRoute redirectPath={'/login'} />}>{/* ~cb-add-protected-route~ */}</Route>
        </Routes>
    );
};

const mapState = (state) => {
    const { isLoggedIn } = state.auth;
    return { isLoggedIn };
};
const mapDispatch = (dispatch) => ({
    alert: (data) => dispatch.toast.alert(data)
});

export default connect(mapState, mapDispatch)(AppRouter);
