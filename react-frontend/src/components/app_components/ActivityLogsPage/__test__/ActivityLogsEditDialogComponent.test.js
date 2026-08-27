import React from "react";
import { render, screen } from "@testing-library/react";

import ActivityLogsEditDialogComponent from "../ActivityLogsEditDialogComponent";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../models";

test("renders activityLogs edit dialog", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <ActivityLogsEditDialogComponent show={true} />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("activityLogs-edit-dialog-component")).toBeInTheDocument();
});
