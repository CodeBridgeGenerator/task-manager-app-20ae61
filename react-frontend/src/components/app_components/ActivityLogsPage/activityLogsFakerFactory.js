
import { faker } from "@faker-js/faker";
export default (user,count,taskIds,userIds) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
task: taskIds[i % taskIds.length],
user: userIds[i % userIds.length],
action: faker.lorem.sentence(""),
details: faker.lorem.sentence(""),

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};
