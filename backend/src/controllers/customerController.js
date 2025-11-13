import Customer from '../models/Customer.js';

// Add new customer
export const addCustomer = async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) return res.status(400).json({ message: 'Name is required' });
    const existing = await Customer.findOne({ name });
    if (existing) return res.status(400).json({ message: 'Customer already exists' });
    const customer = await Customer.create({ name });
    res.status(201).json(customer);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get all customers
export const getCustomers = async (req, res) => {
  try {
    const customers = await Customer.find();
    res.json(customers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
