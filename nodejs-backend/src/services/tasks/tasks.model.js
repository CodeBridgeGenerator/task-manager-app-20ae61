
    module.exports = function (app) {
        const modelName = "tasks";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            title: { type:  String , required: true, index: true, trim: true, comment: "Title, inputText, false, true, true, true, true, true, true, , , , ," },
description: { type:  String , trim: true, comment: "Description, inputTextarea, false, true, true, true, true, true, true, , , , ," },
status: { type:  String , required: true, index: true, trim: true, comment: "Status, dropdown, false, true, true, true, true, true, true, , , , ," },
priority: { type:  String , required: true, index: true, trim: true, comment: "Priority, dropdown, false, true, true, true, true, true, true, , , , ," },
dueDate: { type: Date, comment: "Due Date, p_calendar, false, true, true, true, true, true, true, , , , ," },
assignee: { type: Schema.Types.ObjectId, ref: "users", comment: "Assignee, dropdown, false, true, true, true, true, true, true, users, users, one-to-one, name," },
team: { type: Schema.Types.ObjectId, ref: "teams", comment: "Team, dropdown, false, true, true, true, true, true, true, teams, teams, one-to-one, name," },
tags: { type: [String] , trim: true, description: "isArray", comment: "Tags, chip, false, true, true, true, true, true, true, , , , ," },
completedAt: { type: Date, comment: "Completed At, p_calendar, false, true, true, true, true, true, true, , , , ," },
progress: { type: Number, comment: "Progress, inputNumber, false, true, true, true, true, true, true, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };