import User from "../models/User.js";

export const assignTask = async (req, res) => {
  try {
    const { taskTitle, taskDescription, taskDate, assignTo, category } =
      req.body;

    const employee = await User.findOne({
      firstName: assignTo,
      role: "employee",
    });

    if (!employee) {
      return res.status(404).json({
        message: "Employee not found",
      });
    }

    const newTask = {
      taskTitle,
      taskDescription,
      taskDate,
      category,

      active: true,
      newTask: true,
      completed: false,
      failed: false,
    };

    employee.tasks.push(newTask);

    employee.taskNumbers.newTask += 1;
    employee.taskNumbers.active += 1;

    await employee.save();

    res.status(200).json({
      message: "Task Assigned Successfully",
      employee,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
export const updateTaskStatus = async (req, res) => {
  try {
    const { userId, taskIndex, status } = req.body;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const task = user.tasks[taskIndex];

    if (!task) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    // Reset statuses
    task.active = false;
    task.newTask = false;
    task.completed = false;
    task.failed = false;

    // Update selected status
    task[status] = true;

    // Recalculate task numbers
    user.taskNumbers.active = user.tasks.filter((t) => t.active).length;

    user.taskNumbers.newTask = user.tasks.filter((t) => t.newTask).length;

    user.taskNumbers.completed = user.tasks.filter((t) => t.completed).length;

    user.taskNumbers.failed = user.tasks.filter((t) => t.failed).length;

    await user.save();

    res.status(200).json({
      message: "Task Updated Successfully",
      user,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
