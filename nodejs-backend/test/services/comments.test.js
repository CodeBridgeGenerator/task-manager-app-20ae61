const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("comments service", async () => {
  let thisService;
  let commentCreated;
  let usersServiceResults;
  let users;

  const teamsCreated = await app.service("teams").Model.create({"task":"parentObjectId","title":"new value","description":"new value","status":"new value","priority":"new value","dueDate":"2026-08-27T20:23:48.032Z","assignee":"parentObjectId","team":"parentObjectId","name":"new value","members":"parentObjectId","owner":"parentObjectId"});
const tasksCreated = await app.service("tasks").Model.create({"task":"parentObjectId","title":"new value","description":"new value","status":"new value","priority":"new value","dueDate":"2026-08-27T20:23:48.032Z","assignee":"parentObjectId","team":`${teamsCreated._id}`,"name":"new value","members":"parentObjectId","owner":"parentObjectId","tags":"new value","completedAt":"2026-08-27T20:23:48.033Z","progress":23});

  beforeEach(async () => {
    thisService = await app.service("comments");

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
    assert.ok(thisService, "Registered the service (comments)");
  });

  describe("#create", () => {
    const options = {"task":`${tasksCreated._id}`,"title":"new value","description":"new value","status":"new value","priority":"new value","dueDate":"2026-08-27T20:23:48.032Z","assignee":"parentObjectId","team":`${teamsCreated._id}`,"name":"new value","members":"parentObjectId","owner":"parentObjectId","tags":"new value","completedAt":"2026-08-27T20:23:48.033Z","progress":23,"user":"parentObjectId","content":"new value"};

    beforeEach(async () => {
      commentCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new comment", () => {
      assert.strictEqual(commentCreated.task.toString(), options.task.toString());
assert.strictEqual(commentCreated.user.toString(), options.user.toString());
assert.strictEqual(commentCreated.content, options.content);
    });
  });

  describe("#get", () => {
    it("should retrieve a comment by ID", async () => {
      const retrieved = await thisService.Model.findById(commentCreated._id);
      assert.strictEqual(retrieved._id.toString(), commentCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"task":`${tasksCreated._id}`,"user":`${usersCreated._id}`,"content":"updated value"};

    it("should update an existing comment ", async () => {
      const commentUpdated = await thisService.Model.findByIdAndUpdate(
        commentCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(commentUpdated.task.toString(), options.task.toString());
assert.strictEqual(commentUpdated.user.toString(), options.user.toString());
assert.strictEqual(commentUpdated.content, options.content);
    });
  });

  describe("#delete", async () => {
    it("should delete a comment", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      await app.service("teams").Model.findByIdAndDelete(teamsCreated._id);
await app.service("tasks").Model.findByIdAndDelete(tasksCreated._id);;

      const commentDeleted = await thisService.Model.findByIdAndDelete(commentCreated._id);
      assert.strictEqual(commentDeleted._id.toString(), commentCreated._id.toString());
    });
  });
});