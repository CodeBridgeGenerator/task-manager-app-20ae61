
import { faker } from "@faker-js/faker";
export default (user,count,taskIds,assigneeIds) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
title: faker.lorem.sentence(""),
task: taskIds[i % taskIds.length],
completed: faker.datatype.boolean(""),
assignee: assigneeIds[i % assigneeIds.length],

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};
