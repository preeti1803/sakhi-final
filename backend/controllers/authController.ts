import { Request, Response } from 'express';
import { verifyOtp } from '../services/firebaseServices';

export const loginUser = async (req: Request, res: Response): Promise<void> => {
  try {
    const { idToken, name } = req.body;

    if (!idToken || !name) {
      res.status(400).json({ error: 'Name and idToken are required' });
      return;
    }

    const decoded = await verifyOtp(idToken);

    // Future: store user info in Supabase here
    res.status(200).json({
      message: 'Login successful',
      uid: decoded.uid,
      phone: decoded.phone_number,
      name,
    });
  } catch (err: any) {
    res.status(401).json({ error: err.message });
  }
};
