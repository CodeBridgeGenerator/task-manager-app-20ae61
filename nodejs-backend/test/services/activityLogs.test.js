const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("activityLogs service", async () => {
  let thisService;
  let activityLogCreated;
  let usersServiceResults;
  let users;

  const teamsCreated = await app.service("teams").Model.create({"task":"parentObjectId","title":"new value","description":"new value","status":"new value","priority":"new value","dueDate":"2026-08-27T20:23:48.735Z","assignee":"parentObjectId","team":"parentObjectId","name":"new value","members":"parentObjectId","owner":"parentObjectId"});
const tasksCreated = await app.service("tasks").Model.create({"task":"parentObjectId","title":"new value","description":"new value","status":"new value","priority":"new value","dueDate":"2026-08-27T20:23:48.735Z","assignee":"parentObjectId","team":`${teamsCreated._id}`,"name":"new value","members":"parentObjectId","owner":"parentObjectId","tags":"new value","completedAt":"2026-08-27T20:23:48.742Z","progress":23});

  beforeEach(async () => {
    thisService = await app.service("activityLogs");

    // Create users here
    usersServiceResults = await app.service("users").Model.create(usersRefData);
    users = {
      createdBy: usersServiceResults[0]._id,
      updatedBy: usersServiceResults[0]._id,
    };
  });

  after(async () => {
    if (usersServiceResults) {
      await Promise.all(
        usersServiceResults.map((i) =>
          app.service("users").Model.findByIdAndDelete(i._id)
        )
      );
    }
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (activityLogs)");
  });

  describe("#create", () => {
    const options = {"task":`${tasksCreated._id}`,"title":"new value","description":"new value","status":"new value","priority":"new value","dueDate":"2026-08-27T20:23:48.735Z","assignee":"parentObjectId","team":`${teamsCreated._id}`,"name":"new value","members":"parentObjectId","owner":"parentObjectId","tags":"new value","completedAt":"2026-08-27T20:23:48.742Z","progress":23,"user":"parentObjectId","action":"new value","details":"new value"};

    beforeEach(async () => {
      activityLogCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new activityLog", () => {
      assert.strictEqual(activityLogCreated.task.toString(), options.task.toString());
assert.strictEqual(activityLogCreated.user.toString(), options.user.toString());
assert.strictEqual(activityLogCreated.action, options.action);
assert.strictEqual(activityLogCreated.details, options.details);
    });
  });

  describe("#get", () => {
    it("should retrieve a activityLog by ID", async () => {
      const retrieved = await thisService.Model.findById(activityLogCreated._id);
      assert.strictEqual(retrieved._id.toString(), activityLogCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"task":`${tasksCreated._id}`,"user":`${usersCreated._id}`,"action":"updated value","details":"updated value"};

    it("should update an existing activityLog ", async () => {
      const activityLogUpdated = await thisService.Model.findByIdAndUpdate(
        activityLogCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(activityLogUpdated.task.toString(), options.task.toString());
assert.strictEqual(activityLogUpdated.user.toString(), options.user.toString());
assert.strictEqual(activityLogUpdated.action, options.action);
assert.strictEqual(activityLogUpdated.details, options.details);
    });
  });

  describe("#delete", async () => {
    it("should delete a activityLog", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      await app.service("teams").Model.findByIdAndDelete(teamsCreated._id);
await app.service("tasks").Model.findByIdAndDelete(tasksCreated._id);;

      const activityLogDeleted = await thisService.Model.findByIdAndDelete(activityLogCreated._id);
      assert.strictEqual(activityLogDeleted._id.toString(), activityLogCreated._id.toString());
    });
  });
});