import React from "react";
import ProjectLayout from "../../Layouts/ProjectLayout";
import { connect } from "react-redux";
import ActivityLogsPage from "./ActivityLogsPage";

const ActivityLogProjectLayoutPage = (props) => {
  return (
    <ProjectLayout>
      <ActivityLogsPage />
    </ProjectLayout>
  );
};

const mapState = (state) => {
  const { user, isLoggedIn } = state.auth;
  return { user, isLoggedIn };
};

const mapDispatch = (dispatch) => ({
  alert: (data) => dispatch.toast.alert(data),
});

export default connect(mapState, mapDispatch)(ActivityLogProjectLayoutPage);