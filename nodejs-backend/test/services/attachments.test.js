const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("attachments service", async () => {
  let thisService;
  let attachmentCreated;
  let usersServiceResults;
  let users;

  const teamsCreated = await app.service("teams").Model.create({"task":"parentObjectId","title":"new value","description":"new value","status":"new value","priority":"new value","dueDate":"2026-08-27T20:23:48.299Z","assignee":"parentObjectId","team":"parentObjectId","name":"new value","members":"parentObjectId","owner":"parentObjectId"});
const tasksCreated = await app.service("tasks").Model.create({"task":"parentObjectId","title":"new value","description":"new value","status":"new value","priority":"new value","dueDate":"2026-08-27T20:23:48.299Z","assignee":"parentObjectId","team":`${teamsCreated._id}`,"name":"new value","members":"parentObjectId","owner":"parentObjectId","tags":"new value","completedAt":"2026-08-27T20:23:48.302Z","progress":23});

  beforeEach(async () => {
    thisService = await app.service("attachments");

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
    assert.ok(thisService, "Registered the service (attachments)");
  });

  describe("#create", () => {
    const options = {"task":`${tasksCreated._id}`,"title":"new value","description":"new value","status":"new value","priority":"new value","dueDate":"2026-08-27T20:23:48.299Z","assignee":"parentObjectId","team":`${teamsCreated._id}`,"name":"new value","members":"parentObjectId","owner":"parentObjectId","tags":"new value","completedAt":"2026-08-27T20:23:48.302Z","progress":23,"fileName":"new value","fileUrl":"new value"};

    beforeEach(async () => {
      attachmentCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new attachment", () => {
      assert.strictEqual(attachmentCreated.task.toString(), options.task.toString());
assert.strictEqual(attachmentCreated.fileName, options.fileName);
assert.strictEqual(attachmentCreated.fileUrl, options.fileUrl);
    });
  });

  describe("#get", () => {
    it("should retrieve a attachment by ID", async () => {
      const retrieved = await thisService.Model.findById(attachmentCreated._id);
      assert.strictEqual(retrieved._id.toString(), attachmentCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"task":`${tasksCreated._id}`,"fileName":"updated value","fileUrl":"updated value"};

    it("should update an existing attachment ", async () => {
      const attachmentUpdated = await thisService.Model.findByIdAndUpdate(
        attachmentCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(attachmentUpdated.task.toString(), options.task.toString());
assert.strictEqual(attachmentUpdated.fileName, options.fileName);
assert.strictEqual(attachmentUpdated.fileUrl, options.fileUrl);
    });
  });

  describe("#delete", async () => {
    it("should delete a attachment", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      await app.service("teams").Model.findByIdAndDelete(teamsCreated._id);
await app.service("tasks").Model.findByIdAndDelete(tasksCreated._id);;

      const attachmentDeleted = await thisService.Model.findByIdAndDelete(attachmentCreated._id);
      assert.strictEqual(attachmentDeleted._id.toString(), attachmentCreated._id.toString());
    });
  });
});