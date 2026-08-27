
import { faker } from "@faker-js/faker";
export default (user,count,userIds,taskIds) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
user: userIds[i % userIds.length],
task: taskIds[i % taskIds.length],
type: faker.lorem.sentence(""),
message: faker.lorem.sentence(""),
read: faker.datatype.boolean(""),

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};
