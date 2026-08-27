
    module.exports = function (app) {
        const modelName = "subtasks";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            title: { type:  String , required: true, index: true, trim: true, comment: "Title, inputText, false, true, true, true, true, true, true, , , , ," },
task: { type: Schema.Types.ObjectId, ref: "tasks", comment: "Task, dropdown, false, true, true, true, true, true, true, tasks, tasks, one-to-one, title," },
completed: { type: Boolean, required: true, comment: "Completed, p_boolean, false, true, true, true, true, true, true, , , , ," },
assignee: { type: Schema.Types.ObjectId, ref: "users", comment: "Assignee, dropdown, false, true, true, true, true, true, true, users, users, one-to-one, name," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };