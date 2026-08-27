const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("subtasks service", async () => {
  let thisService;
  let subtaskCreated;
  let usersServiceResults;
  let users;

  const teamsCreated = await app.service("teams").Model.create({"title":"new value","task":"parentObjectId","description":"new value","status":"new value","priority":"new value","dueDate":"2026-08-27T20:23:47.817Z","assignee":"parentObjectId","team":"parentObjectId","name":"new value","members":"parentObjectId","owner":"parentObjectId"});
const tasksCreated = await app.service("tasks").Model.create({"title":"new value","task":"parentObjectId","description":"new value","status":"new value","priority":"new value","dueDate":"2026-08-27T20:23:47.817Z","assignee":"parentObjectId","team":`${teamsCreated._id}`,"name":"new value","members":"parentObjectId","owner":"parentObjectId","tags":"new value","completedAt":"2026-08-27T20:23:47.826Z","progress":23});

  beforeEach(async () => {
    thisService = await app.service("subtasks");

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
    assert.ok(thisService, "Registered the service (subtasks)");
  });

  describe("#create", () => {
    const options = {"title":"new value","task":`${tasksCreated._id}`,"description":"new value","status":"new value","priority":"new value","dueDate":"2026-08-27T20:23:47.817Z","assignee":"parentObjectId","team":`${teamsCreated._id}`,"name":"new value","members":"parentObjectId","owner":"parentObjectId","tags":"new value","completedAt":"2026-08-27T20:23:47.826Z","progress":23,"completed":true};

    beforeEach(async () => {
      subtaskCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new subtask", () => {
      assert.strictEqual(subtaskCreated.title, options.title);
assert.strictEqual(subtaskCreated.task.toString(), options.task.toString());
assert.strictEqual(subtaskCreated.completed, options.completed);
assert.strictEqual(subtaskCreated.completed, options.completed);
assert.strictEqual(subtaskCreated.assignee.toString(), options.assignee.toString());
    });
  });

  describe("#get", () => {
    it("should retrieve a subtask by ID", async () => {
      const retrieved = await thisService.Model.findById(subtaskCreated._id);
      assert.strictEqual(retrieved._id.toString(), subtaskCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"title":"updated value","task":`${tasksCreated._id}`,"completed":false,"assignee":`${usersCreated._id}`};

    it("should update an existing subtask ", async () => {
      const subtaskUpdated = await thisService.Model.findByIdAndUpdate(
        subtaskCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(subtaskUpdated.title, options.title);
assert.strictEqual(subtaskUpdated.task.toString(), options.task.toString());
assert.strictEqual(subtaskUpdated.completed, options.completed);
assert.strictEqual(subtaskUpdated.completed, options.completed);
assert.strictEqual(subtaskUpdated.assignee.toString(), options.assignee.toString());
    });
  });

  describe("#delete", async () => {
    it("should delete a subtask", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      await app.service("teams").Model.findByIdAndDelete(teamsCreated._id);
await app.service("tasks").Model.findByIdAndDelete(tasksCreated._id);;

      const subtaskDeleted = await thisService.Model.findByIdAndDelete(subtaskCreated._id);
      assert.strictEqual(subtaskDeleted._id.toString(), subtaskCreated._id.toString());
    });
  });
});