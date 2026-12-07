export const validateUser = (req, res, next) => {
  const { name, email } = req.body || {};

  if (!name || typeof name !== "string" || !name.trim()) {
    return res.status(400).json({
      success: false,
      message: "Invalid input: Name is required and must be text",
    });
  }

  if (!email || typeof email !== "string" || !email.trim()) {
    return res.status(400).json({
      success: false,
      message: "Invalid input: Valid email is required",
    });
  }

  next();
};

const VALID_STATUSES = ["Pending", "In Progress", "Completed"];

export const validateTask = (req, res, next) => {
  const { title, status } = req.body || {};

  if (!title || typeof title !== "string" || !title.trim()) {
    return res.status(400).json({
      success: false,
      message: "Invalid input: Title is required and must be text",
    });
  }

  if (status !== undefined && !VALID_STATUSES.includes(status)) {
    return res.status(400).json({
      success: false,
      message: `Invalid input: Status must be one of ${VALID_STATUSES.join(", ")}`,
    });
  }

  next();
};

const validateSchema = {
  validateUser,
  validateTask,
  addUser: validateUser,
  updateUser: validateUser,
  addTask: validateTask,
  updateTask: validateTask,
};

export default validateSchema;
