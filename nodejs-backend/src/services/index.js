const tasks = require("./tasks/tasks.service.js");
const teams = require("./teams/teams.service.js");
const subtasks = require("./subtasks/subtasks.service.js");
const comments = require("./comments/comments.service.js");
const attachments = require("./attachments/attachments.service.js");
const notifications = require("./notifications/notifications.service.js");
const activityLogs = require("./activityLogs/activityLogs.service.js");
// ~cb-add-require-service-name~

// eslint-disable-next-line no-unused-vars
module.exports = function (app) {
  app.configure(tasks);
  app.configure(teams);
  app.configure(subtasks);
  app.configure(comments);
  app.configure(attachments);
  app.configure(notifications);
  app.configure(activityLogs);
    // ~cb-add-configure-service-name~
};
