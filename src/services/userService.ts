import User, { IUser } from '../models/User';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const SALT_ROUNDS = 12;
const TOKEN_EXPIRY = '24h';

export class UserServiceError extends Error {
  statusCode: number;
  constructor(message: string, statusCode = 400) {
    super(message);
    this.statusCode = statusCode;
    this.name = 'UserServiceError';
  }
}

const sanitizeUser = (user: IUser) => {
  const obj = user.toObject();
  const { pwd, ...sanitized } = obj;
  return sanitized;
};

export const registerUserService = async (
  username: string,
  email: string,
  pwd: string,
  role: 'Admin' | 'User' = 'User',
): Promise<Omit<IUser, 'pwd'>> => {
  const existingUser = await User.findOne({ $or: [{ username }, { email }] });
  if (existingUser) {
    throw new UserServiceError('Username or email already exists.', 409);
  }

  const hashedPassword = await bcrypt.hash(pwd, SALT_ROUNDS);
  const newUser = await User.create({
    username,
    email,
    pwd: hashedPassword,
    role,
  });

  return sanitizeUser(newUser);
};

export const loginUserService = async (email: string, pwd: string): Promise<string> => {
  const user = await User.findOne({ email });
  if (!user) {
    throw new UserServiceError('Invalid credentials.', 401);
  }

  const isMatch = await bcrypt.compare(pwd, user.pwd as string);
  if (!isMatch) {
    throw new UserServiceError('Invalid credentials.', 401);
  }

  const token = jwt.sign(
    { userId: user._id, role: user.role },
    process.env.JWT_SECRET as string,
    { expiresIn: TOKEN_EXPIRY },
  );

  return token;
};

export const getAllUsersService = async (): Promise<Omit<IUser, 'pwd'>[]> => {
  const users = await User.find().select('-pwd').lean();
  return users;
};

export const getUserByIdService = async (id: string): Promise<Omit<IUser, 'pwd'> | null> => {
  const user = await User.findById(id).select('-pwd').lean();
  return user;
};

export const updateUserService = async (
  id: string,
  userData: Partial<IUser>,
): Promise<Omit<IUser, 'pwd'> | null> => {
  if (userData.pwd) {
    throw new UserServiceError(
      'Password cannot be updated via this endpoint. Use the password reset endpoint.',
      400,
    );
  }
  const updatedUser = await User.findByIdAndUpdate(id, userData, {
    new: true,
    runValidators: true,
  })
    .select('-pwd')
    .lean();
  return updatedUser;
};

export const deleteUserService = async (id: string): Promise<IUser | null> => {
  const deletedUser = await User.findByIdAndDelete(id);
  return deletedUser;
};

export const updatePasswordService = async (
  userId: string,
  currentPassword: string,
  newPassword: string,
): Promise<void> => {
  const user = await User.findById(userId);
  if (!user) {
    throw new UserServiceError('User not found.', 404);
  }

  const isMatch = await bcrypt.compare(currentPassword, user.pwd as string);
  if (!isMatch) {
    throw new UserServiceError('Current password is incorrect.', 401);
  }

  const hashedPassword = await bcrypt.hash(newPassword, SALT_ROUNDS);
  user.pwd = hashedPassword;
  await user.save();
};
