import User, { IUser } from '../models/User';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const saltRounds = 10;

export const registerUserService = async (username: string, email: string, pwd: string, role: 'Admin' | 'User'): Promise<IUser> => {
  if (!username || !email || !pwd) {
    throw new Error('Username, email, and password are required.');
  }
  try {
    const existingUser = await User.findOne({ $or: [{ username }, { email }] });
    if (existingUser) {
      throw new Error('Username or email already exists.');
    }

    const hashedPassword = await bcrypt.hash(pwd, saltRounds);
    const newUser = new User({
      username,
      email,
      pwd: hashedPassword,
      role: role || 'User'
    });
    await newUser.save();
    // Return user without password hash
    const { pwd: _, ...userWithoutPassword } = newUser.toObject();
    return userWithoutPassword;
  } catch (error: any) {
    throw new Error('User registration failed: ' + error.message);
  }
};

export const loginUserService = async (email: string, pwd: string): Promise<string> => {
  if (!email || !pwd) {
    throw new Error('Email and password are required.');
  }
  try {
    const user = await User.findOne({ email });
    if (!user) {
      throw new Error('Invalid credentials.');
    }

    const isMatch = await bcrypt.compare(pwd, user.pwd as string);
    if (!isMatch) {
      throw new Error('Invalid credentials.');
    }

    const token = jwt.sign(
      { userId: user._id, role: user.role },
      process.env.JWT_SECRET as string,
      { expiresIn: '1h' } // Token expires in 1 hour
    );
    return token;
  } catch (error: any) {
    throw new Error('Login failed: ' + error.message);
  }
};

export const getAllUsersService = async (): Promise<IUser[]> => {
  try {
    const users = await User.find().select('-pwd'); // Exclude password hash
    return users;
  } catch (error: any) {
    throw new Error('Failed to fetch users: ' + error.message);
  }
};

export const getUserByIdService = async (id: string): Promise<IUser | null> => {
  try {
    const user = await User.findById(id).select('-pwd'); // Exclude password hash
    return user;
  } catch (error: any) {
    throw new Error('Failed to fetch user: ' + error.message);
  }
};

export const updateUserService = async (id: string, userData: Partial<IUser>): Promise<IUser | null> => {
  try {
    // Ensure password is not updated directly via this method if it exists in userData
    if (userData.pwd) {
      throw new Error('Password cannot be updated directly via this endpoint. Use a dedicated password reset mechanism.');
    }
    const updatedUser = await User.findByIdAndUpdate(id, userData, {
      new: true,
      runValidators: true
    }).select('-pwd'); // Exclude password hash
    return updatedUser;
  } catch (error: any) {
    throw new Error('Failed to update user: ' + error.message);
  }
};

export const deleteUserService = async (id: string): Promise<IUser | null> => {
  try {
    const deletedUser = await User.findByIdAndDelete(id);
    return deletedUser;
  } catch (error: any) {
    throw new Error('Failed to delete user: ' + error.message);
  }
};
