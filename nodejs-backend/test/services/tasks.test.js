const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("tasks service", async () => {
  let thisService;
  let taskCreated;
  let usersServiceResults;
  let users;

  const teamsCreated = await app.service("teams").Model.create({"title":"new value","description":"new value","status":"new value","priority":"new value","dueDate":"2026-08-27T20:23:47.181Z","assignee":"parentObjectId","team":"parentObjectId","name":"new value","members":"parentObjectId","owner":"parentObjectId"});

  beforeEach(async () => {
    thisService = await app.service("tasks");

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
    assert.ok(thisService, "Registered the service (tasks)");
  });

  describe("#create", () => {
    const options = {"title":"new value","description":"new value","status":"new value","priority":"new value","dueDate":"2026-08-27T20:23:47.181Z","assignee":"parentObjectId","team":`${teamsCreated._id}`,"name":"new value","members":"parentObjectId","owner":"parentObjectId","tags":"new value","completedAt":"2026-08-27T20:23:47.184Z","progress":23};

    beforeEach(async () => {
      taskCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new task", () => {
      assert.strictEqual(taskCreated.title, options.title);
assert.strictEqual(taskCreated.description, options.description);
assert.strictEqual(taskCreated.status, options.status);
assert.strictEqual(taskCreated.priority, options.priority);
assert.strictEqual(taskCreated.dueDate.toISOString(), options.dueDate);
assert.strictEqual(taskCreated.assignee.toString(), options.assignee.toString());
assert.strictEqual(taskCreated.team.toString(), options.team.toString());
assert.strictEqual(taskCreated.tags, options.tags);
assert.strictEqual(taskCreated.completedAt.toISOString(), options.completedAt);
assert.strictEqual(taskCreated.progress, options.progress);
    });
  });

  describe("#get", () => {
    it("should retrieve a task by ID", async () => {
      const retrieved = await thisService.Model.findById(taskCreated._id);
      assert.strictEqual(retrieved._id.toString(), taskCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"title":"updated value","description":"updated value","status":"updated value","priority":"updated value","dueDate":"2026-08-27T20:23:47.181Z","assignee":`${usersCreated._id}`,"team":`${teamsCreated._id}`,"tags":"updated value","completedAt":"2026-08-27T20:23:47.184Z","progress":100};

    it("should update an existing task ", async () => {
      const taskUpdated = await thisService.Model.findByIdAndUpdate(
        taskCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(taskUpdated.title, options.title);
assert.strictEqual(taskUpdated.description, options.description);
assert.strictEqual(taskUpdated.status, options.status);
assert.strictEqual(taskUpdated.priority, options.priority);
assert.strictEqual(taskUpdated.dueDate.toISOString(), options.dueDate);
assert.strictEqual(taskUpdated.assignee.toString(), options.assignee.toString());
assert.strictEqual(taskUpdated.team.toString(), options.team.toString());
assert.strictEqual(taskUpdated.tags, options.tags);
assert.strictEqual(taskUpdated.completedAt.toISOString(), options.completedAt);
assert.strictEqual(taskUpdated.progress, options.progress);
    });
  });

  describe("#delete", async () => {
    it("should delete a task", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      await app.service("teams").Model.findByIdAndDelete(teamsCreated._id);;

      const taskDeleted = await thisService.Model.findByIdAndDelete(taskCreated._id);
      assert.strictEqual(taskDeleted._id.toString(), taskCreated._id.toString());
    });
  });
});