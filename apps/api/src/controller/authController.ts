import { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import {clients} from "@repo/db/clients"


const JWT_SECRET = process.env.JWT_SECRET || 'your_super_secret_jwt_key';
const JWT_EXPIRES_IN = '1d';

// Helper function to sign JWT tokens using plain string roles
const signToken = (id: string, email: string, role: string): string => {
  return jwt.sign({ id, email, role }, JWT_SECRET, {
    expiresIn: JWT_EXPIRES_IN,
  });
};

// 1. SIGNUP / USER REGISTRATION
export const signup = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, email, password, role, companyName, gstNumber, contactPhone, category } = req.body;

    // Validate if the email is already in use
    const existingUser = await clients.user.findUnique({ where: { email } });
    if (existingUser) {
      res.status(400).json({ message: 'Email is already registered.' });
      return;
    }

    // Hash the password securely
    const hashedPassword = await bcrypt.hash(password, 12);

    // Database Transaction: Safely create User and Vendor profiles together if needed
    const result = await clients.$transaction(async (tx) => {
      const newUser = await tx.user.create({
        data: {
          name,
          email,
          passwordHash: hashedPassword,
          role, // Accepts plain strings like 'VENDOR', 'PROCUREMENT_OFFICER', etc.
        },
      });

      // If registering as a vendor, automatically instantiate the linked vendor details table
      if (role === 'VENDOR') {
        if (!companyName || !gstNumber || !contactPhone || !category) {
          throw new Error('Vendor profile registration requires companyName, gstNumber, contactPhone, and category.');
        }

        await tx.vendor.create({
          data: {
            userId: newUser.id,
            companyName,
            gstNumber,
            contactPhone,
            category,
            status: 'PENDING_REVIEW', // Initial string status for new suppliers
          },
        });
      }

      return newUser;
    });

    // Sign session token
    const token = signToken(result.id, result.email, result.role);

    res.status(201).json({
      status: 'success',
      token,
      data: {
        user: {
          id: result.id,
          name: result.name,
          email: result.email,
          role: result.role,
        },
      },
    });
  } catch (error: any) {
    res.status(500).json({ message: error.message || 'Internal registration error occurred.' });
  }
};

// 2. LOGIN / USER AUTHENTICATION
export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;

    // Check if email and password fields exist in the request body
    if (!email || !password) {
      res.status(400).json({ message: 'Please provide both email and password.' });
      return;
    }

    // Lookup user in the database
    const user = await clients.user.findUnique({ where: { email } });
    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
      res.status(401).json({ message: 'Incorrect email or password.' });
      return;
    }

    // Generate session JWT token
    const token = signToken(user.id, user.email, user.role);

    res.status(200).json({
      status: 'success',
      token,
      data: {
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role, // Returned as a plain string string to the frontend
        },
      },
    });
  } catch (error) {
    res.status(500).json({ message: 'Internal exception encountered during log in process.' });
  }
};

export const oauthLogin = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, name, role, companyName, gstNumber, contactPhone, category } = req.body;
    if (!email) {
      res.status(400).json({ message: 'Email is required from OAuth provider.' });
      return;
    }
    let user = await clients.user.findUnique({ where: { email } });
    if (!user) {
      const defaultPassword = await bcrypt.hash('OAuth_Default_' + Date.now(), 12);
      const userRole = role || 'VENDOR';
      user = await clients.$transaction(async (tx) => {
        const newUser = await tx.user.create({
          data: {
            name: name || 'OAuth User',
            email,
            passwordHash: defaultPassword,
            role: userRole
          }
        });
        if (userRole === 'VENDOR') {
          await tx.vendor.create({
            data: {
              userId: newUser.id,
              companyName: companyName || name || 'OAuth Vendor',
              gstNumber: gstNumber || 'PENDING',
              contactPhone: contactPhone || 'PENDING',
              category: category || 'General',
              status: 'PENDING_REVIEW'
            }
          });
        }
        return newUser;
      });
    }
    const token = signToken(user.id, user.email, user.role);
    res.status(200).json({
      status: 'success',
      token,
      data: {
        user: { id: user.id, name: user.name, email: user.email, role: user.role }
      }
    });
  } catch (error: any) {
    res.status(500).json({ message: error.message || 'OAuth logic failed' });
  }
};