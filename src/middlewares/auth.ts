import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

interface AuthRequest extends Request {
  user?: { userId: string; role: 'Admin' | 'User' };
}

const authenticate = (allowedRoles: ('Admin' | 'User')[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (token == null) {
      return res.status(401).json({ success: false, message: 'Unauthorized: No token provided.' });
    }

    jwt.verify(token, process.env.JWT_SECRET as string, (err, decoded) => {
      if (err) {
        return res.status(403).json({ success: false, message: 'Unauthorized: Invalid token.' });
      }

      const { userId, role } = decoded as { userId: string; role: 'Admin' | 'User' };

      if (!allowedRoles.includes(role)) {
        return res.status(403).json({ success: false, message: `Unauthorized: Role '${role}' is not allowed.` });
      }

      req.user = { userId, role };
      next();
    });
  };
};

export default authenticate;
