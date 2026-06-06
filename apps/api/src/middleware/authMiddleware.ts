import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'your_super_secret_jwt_key';

// Define a simple custom request interface using regular strings for the role
export interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    email: string;
    role: string; // Plain string instead of an Enum type
  };
}

interface JwtPayload {
  id: string;
  email: string;
  role: string;
}

// 1. GATE 1: Verify JWT token validity and handle sessions
export const protect = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    let token: string | undefined;

    // Check for Bearer token in the Authorization header
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith('Bearer')
    ) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      res.status(401).json({ message: 'You are not logged in. Please log in to get access.' });
      return;
    }

    // Decode and verify the token payload
    const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload;

    // Attach user metadata cleanly to the request object
    req.user = {
      id: decoded.id,
      email: decoded.email,
      role: decoded.role, // This will be a string like 'VENDOR' or 'MANAGER'
    };

    next();
  } catch (error) {
    res.status(401).json({ message: 'Invalid or expired token. Authentication failed.' });
  }
};

// 2. GATE 2: Restrict routes based on string roles
export const restrictTo = (...allowedRoles: string[]) => {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
    // Check if user exists on the request and if their role string matches the allowed list
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      res.status(403).json({
        message: 'Forbidden: You do not have permission to perform this action.',
      });
      return;
    }
    next();
  };
};