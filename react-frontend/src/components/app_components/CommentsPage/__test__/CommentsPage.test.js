import React from "react";
import { render, screen } from "@testing-library/react";

import CommentsPage from "../CommentsPage";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../../models";

test("renders comments page", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <CommentsPage />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("comments-datatable")).toBeInTheDocument();
    expect(screen.getByRole("comments-add-button")).toBeInTheDocument();
});
