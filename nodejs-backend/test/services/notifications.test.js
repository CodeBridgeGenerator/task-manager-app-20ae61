const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("notifications service", async () => {
  let thisService;
  let notificationCreated;
  let usersServiceResults;
  let users;

  const teamsCreated = await app.service("teams").Model.create({"user":"parentObjectId","task":"parentObjectId","title":"new value","description":"new value","status":"new value","priority":"new value","dueDate":"2026-08-27T20:23:48.534Z","assignee":"parentObjectId","team":"parentObjectId","name":"new value","members":"parentObjectId","owner":"parentObjectId"});
const tasksCreated = await app.service("tasks").Model.create({"user":"parentObjectId","task":"parentObjectId","title":"new value","description":"new value","status":"new value","priority":"new value","dueDate":"2026-08-27T20:23:48.534Z","assignee":"parentObjectId","team":`${teamsCreated._id}`,"name":"new value","members":"parentObjectId","owner":"parentObjectId","tags":"new value","completedAt":"2026-08-27T20:23:48.536Z","progress":23});

  beforeEach(async () => {
    thisService = await app.service("notifications");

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
    assert.ok(thisService, "Registered the service (notifications)");
  });

  describe("#create", () => {
    const options = {"user":"parentObjectId","task":`${tasksCreated._id}`,"title":"new value","description":"new value","status":"new value","priority":"new value","dueDate":"2026-08-27T20:23:48.534Z","assignee":"parentObjectId","team":`${teamsCreated._id}`,"name":"new value","members":"parentObjectId","owner":"parentObjectId","tags":"new value","completedAt":"2026-08-27T20:23:48.536Z","progress":23,"type":"new value","message":"new value","read":true};

    beforeEach(async () => {
      notificationCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new notification", () => {
      assert.strictEqual(notificationCreated.user.toString(), options.user.toString());
assert.strictEqual(notificationCreated.task.toString(), options.task.toString());
assert.strictEqual(notificationCreated.type, options.type);
assert.strictEqual(notificationCreated.message, options.message);
assert.strictEqual(notificationCreated.read, options.read);
assert.strictEqual(notificationCreated.read, options.read);
    });
  });

  describe("#get", () => {
    it("should retrieve a notification by ID", async () => {
      const retrieved = await thisService.Model.findById(notificationCreated._id);
      assert.strictEqual(retrieved._id.toString(), notificationCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"user":`${usersCreated._id}`,"task":`${tasksCreated._id}`,"type":"updated value","message":"updated value","read":false};

    it("should update an existing notification ", async () => {
      const notificationUpdated = await thisService.Model.findByIdAndUpdate(
        notificationCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(notificationUpdated.user.toString(), options.user.toString());
assert.strictEqual(notificationUpdated.task.toString(), options.task.toString());
assert.strictEqual(notificationUpdated.type, options.type);
assert.strictEqual(notificationUpdated.message, options.message);
assert.strictEqual(notificationUpdated.read, options.read);
assert.strictEqual(notificationUpdated.read, options.read);
    });
  });

  describe("#delete", async () => {
    it("should delete a notification", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      await app.service("teams").Model.findByIdAndDelete(teamsCreated._id);
await app.service("tasks").Model.findByIdAndDelete(tasksCreated._id);;

      const notificationDeleted = await thisService.Model.findByIdAndDelete(notificationCreated._id);
      assert.strictEqual(notificationDeleted._id.toString(), notificationCreated._id.toString());
    });
  });
});