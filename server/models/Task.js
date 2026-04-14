const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add a task title'],
    trim: true,
    maxlength: [100, 'Title cannot be more than 100 characters']
  },
  description: {
    type: String,
    maxlength: [500, 'Description cannot be more than 500 characters']
  },
  dueDate: {
    type: Date,
    required: [true, 'Please add a due date']
  },
  priority: {
    type: String,
    enum: ['Low', 'Medium', 'High'],
    default: 'Medium'
  },
  category: {
    type: String,
    enum: ['Work', 'Study', 'Personal'],
    default: 'Personal'
  },
  isBoss: {
    type: Boolean,
    default: false
  },
  completed: {
    type: Boolean,
    default: false
  },
  completedAt: {
    type: Date
  },
  xpReward: {
    type: Number,
    default: function() {
      const rewards = { Low: 10, Medium: 20, High: 50 };
      return this.isBoss ? rewards[this.priority] * 3 : rewards[this.priority];
    }
  },
  coinReward: {
    type: Number,
    default: function() {
      const rewards = { Low: 10, Medium: 20, High: 50 };
      return this.isBoss ? rewards[this.priority] * 3 : rewards[this.priority];
    }
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Task', taskSchema);