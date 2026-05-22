import Complaint from '../models/Complaint.js';

export const createComplaint = async (req, res) => {
  try {
    const { order, message } = req.body;
    const complaint = await Complaint.create({
      customer: req.user._id,
      order,
      message,
    });
    const populated = await Complaint.findById(complaint._id).populate(
      'order',
      'status totalAmount'
    );
    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMyComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find({ customer: req.user._id })
      .populate('order', 'status totalAmount deliveryDate')
      .sort({ createdAt: -1 });
    res.json(complaints);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAllComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find()
      .populate('customer', 'name email phone')
      .populate('order', 'status totalAmount')
      .sort({ createdAt: -1 });
    res.json(complaints);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateComplaint = async (req, res) => {
  try {
    const { status, adminResponse } = req.body;
    const complaint = await Complaint.findByIdAndUpdate(
      req.params.id,
      { status, adminResponse },
      { new: true }
    )
      .populate('customer', 'name email')
      .populate('order', 'status totalAmount');
    if (!complaint) return res.status(404).json({ message: 'Complaint not found' });
    res.json(complaint);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
