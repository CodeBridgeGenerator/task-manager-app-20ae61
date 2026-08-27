
    module.exports = function (app) {
        const modelName = "notifications";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            user: { type: Schema.Types.ObjectId, ref: "users", comment: "User, dropdown, false, true, true, true, true, true, true, users, users, one-to-one, name," },
task: { type: Schema.Types.ObjectId, ref: "tasks", comment: "Task, dropdown, false, true, true, true, true, true, true, tasks, tasks, one-to-one, title," },
type: { type:  String , required: true, index: true, trim: true, comment: "Type, dropdown, false, true, true, true, true, true, true, , , , ," },
message: { type:  String , required: true, trim: true, comment: "Message, inputTextarea, false, true, true, true, true, true, true, , , , ," },
read: { type: Boolean, required: true, comment: "Read, p_boolean, false, true, true, true, true, true, true, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };