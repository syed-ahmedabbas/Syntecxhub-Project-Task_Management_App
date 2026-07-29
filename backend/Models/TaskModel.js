const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const TaskSchema = new Schema({
    userId: {
        type: Schema.Types.ObjectId,
        ref: 'users',
        required: true
    },
    user: {
        type: Schema.Types.ObjectId,
        ref: 'users'
    },
    taskName: {
        type: String,
        required: true
    },
    isDone: {
        type: Boolean,
        required: true,
        default: false
    },
    priority: {
        type: String,
        enum: ['Low', 'Medium', 'High'],
        default: 'Medium'
    },
    dueDate: {
        type: Date,
        default: null
    }
}, { timestamps: true });

TaskSchema.pre('validate', function(next) {
    if (this.userId && !this.user) {
        this.user = this.userId;
    } else if (this.user && !this.userId) {
        this.userId = this.user;
    }
    next();
});

const TaskModel = mongoose.model('todos', TaskSchema);
module.exports = TaskModel;