import React from "react";
import { render, screen } from "@testing-library/react";

import ActivityLogsPage from "../ActivityLogsPage";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../../models";

test("renders activityLogs page", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <ActivityLogsPage />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("activityLogs-datatable")).toBeInTheDocument();
    expect(screen.getByRole("activityLogs-add-button")).toBeInTheDocument();
});
