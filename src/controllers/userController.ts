import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { ApiResponse } from '../utils/apiResponse';
import {
  registerUserService,
  loginUserService,
  getAllUsersService,
  getUserByIdService,
  updateUserService,
  deleteUserService,
  updatePasswordService,
} from '../services/userService';

export const registerUser = asyncHandler(async (req: Request, res: Response) => {
  const { username, email, pwd, role } = req.body;
  const newUser = await registerUserService(username, email, pwd, role);
  return ApiResponse.created(res, newUser, 'User registered successfully');
});

export const loginUser = asyncHandler(async (req: Request, res: Response) => {
  const { email, pwd } = req.body;
  const token = await loginUserService(email, pwd);
  return ApiResponse.success(res, { token }, 'Login successful');
});

export const getAllUsers = asyncHandler(async (req: Request, res: Response) => {
  const users = await getAllUsersService();
  return ApiResponse.success(res, users, 'Users retrieved');
});

export const getUserById = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const user = await getUserByIdService(id);
  if (!user) {
    return ApiResponse.success(res, null, 'User not found');
  }
  return ApiResponse.success(res, user, 'User retrieved');
});

export const updateUserController = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const userData = req.body;
  const updatedUser = await updateUserService(id, userData);
  if (!updatedUser) {
    return ApiResponse.success(res, null, 'User not found');
  }
  return ApiResponse.success(res, updatedUser, 'User updated successfully');
});

export const deleteUserController = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const deletedUser = await deleteUserService(id);
  if (!deletedUser) {
    return ApiResponse.success(res, null, 'User not found');
  }
  return ApiResponse.success(res, null, 'User deleted successfully');
});

export const getProfile = asyncHandler(async (req: Request, res: Response) => {
  const userId = (req as any).user.userId;
  const user = await getUserByIdService(userId);
  if (!user) {
    return ApiResponse.success(res, null, 'User not found');
  }
  return ApiResponse.success(res, user, 'Profile retrieved');
});

export const updatePassword = asyncHandler(async (req: Request, res: Response) => {
  const userId = (req as any).user.userId;
  const { currentPassword, newPassword } = req.body;
  await updatePasswordService(userId, currentPassword, newPassword);
  return ApiResponse.success(res, null, 'Password updated successfully');
});
