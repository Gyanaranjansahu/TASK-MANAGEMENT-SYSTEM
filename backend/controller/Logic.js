import User from "../schema/createModel.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import Task from "../schema/Task.js";
import { uploadToCloudinary } from "../config/upload.js";
import fs from "fs/promises";

const isProduction =
  process.env.NODE_ENV === "production" || Boolean(process.env.VERCEL);

const getAuthCookieOptions = () => ({
  httpOnly: true,
  secure: isProduction,
  sameSite: isProduction ? "none" : "lax",
});

class Logic {

  // ================= USER =================

  // Register
  static register = async (req, res, next) => {
    try {
      const { name, email, password } = req.body || {};

      if (!name?.trim() || !email?.trim() || !password) {
        return res.status(400).json({
          message: "Name, email, and password are required",
        });
      }

      if (password.length < 6) {
        return res.status(400).json({
          message: "Password must be at least 6 characters",
        });
      }

      const normalizedEmail = email.trim().toLowerCase();

      const alreadyExist = await User.findOne({ email: normalizedEmail });

      if (alreadyExist) {
        return res.status(400).json({
          message: "Email already exists",
        });
      }

      const defaultProfile =
        "https://images.unsplash.com/placeholder-avatars/extra-large.jpg?w=150&dpr=2&crop=faces&bg=%23fff&h=150&auto=format&fit=crop&q=60&ixlib=rb-4.1.0";

      let userProfile = defaultProfile;

      try {
        if (req.file) {
          userProfile = await uploadToCloudinary(
            req.file,
            "user_profile"
          );
        }
      } finally {
        if (req.file?.path) {
          await fs.unlink(req.file.path).catch((error) => {
            console.error("Local image cleanup failed:", error);
          });
        }
      }

      // Create admin if one does not exist and admin env vars are configured
      const isAdmin = await User.findOne({ role: "admin" });
      const adminEmail = process.env.EMAIL?.trim().toLowerCase();

      if (
        !isAdmin &&
        adminEmail &&
        process.env.PASSWORD &&
        process.env.NAME &&
        normalizedEmail !== adminEmail
      ) {
        const hashing = await bcrypt.hash(process.env.PASSWORD, 10);

        await User.create({
          name: process.env.NAME,
          email: adminEmail,
          password: hashing,
          profile:
            "https://res.cloudinary.com/xe0gnpw8/image/upload/v1790914859/profile_images/hvfzlryj206n7xnabyos.jpg",
          role: "admin",
        });
      }

      const bcryptPass = await bcrypt.hash(password, 10);

      const user = await User.create({
        name: name.trim(),
        email: normalizedEmail,
        password: bcryptPass,
        profile: userProfile,
      });

      return res.status(201).json({
        success: true,
        message: "Registration Successfully",
        user: {
          name: user.name,
          email: user.email,
          profile: user.profile,
        },
      });

    } catch (error) {
      next(error);
    }
  };


  // Login
  static login = async (req, res, next) => {
    try {
      const { email, password } = req.body || {};

      if (!email?.trim() || !password) {
        return res.status(400).json({
          message: "Email and password are required",
        });
      }

      const exist = await User.findOne({ email: email.trim().toLowerCase() });

      if (!exist) {
        return res.status(404).json({
          message: "User not found",
        });
      }

      const verifyPass = await bcrypt.compare(
        password,
        exist.password
      );

      if (!verifyPass) {
        return res.status(401).json({
          message: "Invalid Password",
        });
      }

      const token = jwt.sign(
        { id: exist._id, role: exist.role },
        process.env.SECRET_TOKEN,
        { expiresIn: "1d" }
      );

      res.cookie("token", token, {
        ...getAuthCookieOptions(),
        maxAge: 24 * 60 * 60 * 1000,
      });

      return res.status(200).json({
        message: "Login Successfully",
      });

    } catch (error) {
      next(error);
    }
  };


  // Profile
  static Profile = async (req, res, next) => {
    try {
      const id = req.user.id;

      const exist = await User.findById(id).select("-password -role");

      if (!exist) {
        return res.status(404).json({
          message: "Profile not found",
        });
      }

      return res.status(200).json({
        user: exist,
      });

    } catch (error) {
      next(error);
    }
  };


  // Update Profile
  static updateProfile = async(req, res, next) => {
    try {
      const id = req.user.id;
      console.log(id);
      
      const exist = await User.findById(id);

      if (!exist) {
        return res.status(404).json({
          message: "Profile not found",
        });
      }

      let userProfile = exist.profile;

      try {
        if (req.file) {
          userProfile = await uploadToCloudinary(
            req.file,
            "user_profile"
          );
        }
      } finally {
        if (req.file?.path) {
          await fs.unlink(req.file.path).catch((error) => {
            console.error("Local image cleanup failed:", error);
          });
        }
      }

      const updatedUser = await User.findByIdAndUpdate(
        id,
        {
          name: req.body?.name || exist.name,
          profile: userProfile,
        },
        {
           returnDocument: "after" ,
          runValidators: true,
        }
      ).select("-password -role");

      return res.status(200).json({
        success: true,
        message: "Profile Updated Successfully",
        user: updatedUser,
      });

    } catch (error) {
      next(error);
    }
  };


  // Delete Profile
  static deleteProfile = async (req, res, next) => {
    try {
      const id = req.user.id;

      const exist = await User.findById(id);

      if (!exist) {
        return res.status(404).json({
          message: "Profile not found",
        });
      }

      await User.findByIdAndDelete(id);

      return res.status(200).json({
        message: "Profile Deleted",
      });

    } catch (error) {
      next(error);
    }
  };


  // ================= TASK =================

  // Create Task
  static creatTask = async (req, res, next) => {
    try {
      const id = req.user.id;

      const {
        title,
        description,
        priority,
        status,
        dueDate,
      } = req.body || {};

      const task = await Task.create({
        title,
        description,
        priority,
        status,
        dueDate: dueDate || undefined,
        user: id,
      });

      return res.status(201).json({
        message: "Task created",
        task,
      });

    } catch (error) {
      next(error);
    }
  };


  // Get All Tasks
  static GetTask = async (req, res, next) => {
    try {
      const id = req.user.id;

      const task = await Task.find({ user: id }).sort({
        createdAt: -1,
      });

      return res.status(200).json({
        message: "Tasks fetched successfully",
        task,
      });

    } catch (error) {
      next(error);
    }
  };


  // Delete Task
  static deleteTask = async (req, res, next) => {
    try {
      const { taskId } = req.body || {};
      const id = req.user.id;

      if (!taskId) {
        return res.status(400).json({
          message: "Task ID is required",
        });
      }

      const remove = await Task.findOneAndDelete({
        _id: taskId,
        user: id,
      });

      if (!remove) {
        return res.status(404).json({
          message: "Task not found",
        });
      }

      return res.status(200).json({
        message: "Task Deleted Successfully",
      });

    } catch (error) {
      next(error);
    }
  };


  // Update Task Details
 
static updateTask = async (req, res, next) => {
  try {
    const id = req.user.id;

    const {
      taskId,
      title,
      description,
      priority,
      dueDate,
      status,
    } = req.body || {};

    if (!taskId) {
      return res.status(400).json({
        message: "Task ID is required",
      });
    }

    const updatedTask = await Task.findOneAndUpdate(
      { _id: taskId, user: id },
      {
        ...(title !== undefined && { title }),
        ...(description !== undefined && { description }),
        ...(priority !== undefined && { priority }),
        ...(dueDate !== undefined && { dueDate: dueDate || null }),
        ...(status !== undefined && { status }),
      },
      {
        returnDocument: "after",
        runValidators: true,
      }
    );

    if (!updatedTask) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    return res.status(200).json({
      message: "Task Updated Successfully",
      task: updatedTask,
    });

  } catch (error) {
    next(error);
  }
};



  // Update Task Status
  static updateAction = async (req, res, next) => {
    try {
      const id = req.user.id;
      const { taskId, status } = req.body || {};

      if (!taskId || !status) {
        return res.status(400).json({
          message: "Task ID and status are required",
        });
      }

      const update = await Task.findOneAndUpdate(
        { _id: taskId, user: id },
        { status },
        {
          returnDocument: "after",
          runValidators: true,
        }
      );

      if (!update) {
        return res.status(404).json({
          message: "Task not found",
        });
      }

      return res.status(200).json({
        message: "Status Updated",
        task: update,
      });

    } catch (error) {
      next(error);
    }
  };


  // Get All Completed Tasks
  static getAllSuccessTask = async (req, res, next) => {
    try {
      const id = req.user.id;

      const find = await Task.find({
        user: id,
        status: "completed",
      });

      return res.status(200).json({
        find,
      });

    } catch (error) {
      next(error);
    }
  };

static Logout = async (req, res, next) => {
  try {
    res.clearCookie("token", getAuthCookieOptions());

    return res.status(200).json({
      success: true,
      message: "Logout Successfully",
    });

  } catch (error) {
    next(error);
  }
};


  // ================= ADMIN =================

  static updateAdmin = async (req, res, next) => {
    try {
      // Admin update logic
    } catch (error) {
      next(error);
    }
  };


  static deleteAdmin = async (req, res, next) => {
    try {
      // Admin delete logic
    } catch (error) {
      next(error);
    }
  };


  static getAllUser = async (req, res, next) => {
    try {
      // Get all users logic
    } catch (error) {
      next(error);
    }
  };

}

export default Logic;