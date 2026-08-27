import React from "react";
import { render, screen } from "@testing-library/react";

import AttachmentsPage from "../AttachmentsPage";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../../models";

test("renders attachments page", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <AttachmentsPage />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("attachments-datatable")).toBeInTheDocument();
    expect(screen.getByRole("attachments-add-button")).toBeInTheDocument();
});
