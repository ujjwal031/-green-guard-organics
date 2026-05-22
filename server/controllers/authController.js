import User from '../models/User.js';
import generateToken from '../utils/generateToken.js';

export const register = async (req, res) => {
  try {
    const { name, email, password, phone, role, address, city, area } = req.body;

    if (role === 'admin') {
      return res.status(403).json({ message: 'Admin registration not allowed' });
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const user = await User.create({
      name,
      email,
      password,
      phone,
      role: role || 'customer',
      address,
      city,
      area,
    });

    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const LEGACY_EMAIL_ALIASES = {
  'admin@greencartorganics.com': 'admin@greenguard.com',
};

export const login = async (req, res) => {
  try {
    const { email, password, role } = req.body;
    let user = await User.findOne({ email });
    if (!user && LEGACY_EMAIL_ALIASES[email]) {
      user = await User.findOne({ email: LEGACY_EMAIL_ALIASES[email] });
    }

    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // Role from UI is optional — always log in with the account's real role
    if (!user.isActive) {
      return res.status(403).json({ message: 'Account deactivated' });
    }

    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      area: user.area,
      city: user.city,
      token: generateToken(user._id),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .select('-password')
      .populate('assignedProducts', 'name category');
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
