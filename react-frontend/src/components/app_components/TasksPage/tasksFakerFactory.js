
import { faker } from "@faker-js/faker";
export default (user,count,assigneeIds,teamIds) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
title: faker.lorem.sentence(""),
description: faker.lorem.sentence(""),
status: faker.lorem.sentence(""),
priority: faker.lorem.sentence(""),
dueDate: faker.date.recent(""),
assignee: assigneeIds[i % assigneeIds.length],
team: teamIds[i % teamIds.length],
tags: faker.lorem.sentence(""),
completedAt: faker.date.recent(""),
progress: faker.number.int(""),

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};
