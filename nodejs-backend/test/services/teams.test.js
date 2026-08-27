const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("teams service", async () => {
  let thisService;
  let teamCreated;
  let usersServiceResults;
  let users;

  

  beforeEach(async () => {
    thisService = await app.service("teams");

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
    assert.ok(thisService, "Registered the service (teams)");
  });

  describe("#create", () => {
    const options = {"name":"new value","description":"new value","members":"parentObjectId","owner":"parentObjectId"};

    beforeEach(async () => {
      teamCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new team", () => {
      assert.strictEqual(teamCreated.name, options.name);
assert.strictEqual(teamCreated.description, options.description);
assert.strictEqual(teamCreated.members.toString(), options.members.toString());
assert.strictEqual(teamCreated.owner.toString(), options.owner.toString());
    });
  });

  describe("#get", () => {
    it("should retrieve a team by ID", async () => {
      const retrieved = await thisService.Model.findById(teamCreated._id);
      assert.strictEqual(retrieved._id.toString(), teamCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"name":"updated value","description":"updated value","members":`${usersCreated._id}`,"owner":`${usersCreated._id}`};

    it("should update an existing team ", async () => {
      const teamUpdated = await thisService.Model.findByIdAndUpdate(
        teamCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(teamUpdated.name, options.name);
assert.strictEqual(teamUpdated.description, options.description);
assert.strictEqual(teamUpdated.members.toString(), options.members.toString());
assert.strictEqual(teamUpdated.owner.toString(), options.owner.toString());
    });
  });

  describe("#delete", async () => {
    it("should delete a team", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      ;

      const teamDeleted = await thisService.Model.findByIdAndDelete(teamCreated._id);
      assert.strictEqual(teamDeleted._id.toString(), teamCreated._id.toString());
    });
  });
});