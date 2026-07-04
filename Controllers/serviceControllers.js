const Service = require("../models/Service");

const getAllServices = async (req, res) => {
  try {
    const services = await Service.find().sort({ category: 1 });
    res.status(200).json(services);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch services", error: err.message });
  }
};

const createService = async (req, res) => {
  try {
    const service = await Service.create(req.body);
    res.status(201).json(service);
  } catch (err) {
    res.status(500).json({ message: "Failed to add service", error: err.message });
  }
};

const updateService = async (req, res) => {
  try {
    const { id } = req.params;
    const service = await Service.findByIdAndUpdate(id, req.body, { new: true });
    if (!service) return res.status(404).json({ message: "Service not found" });
    res.status(200).json(service);
  } catch (err) {
    res.status(500).json({ message: "Failed to update service", error: err.message });
  }
};

const deleteService = async (req, res) => {
  try {
    const { id } = req.params;
    const service = await Service.findByIdAndDelete(id);
    if (!service) return res.status(404).json({ message: "Service not found" });
    res.status(200).json({ message: "Service deleted" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete service", error: err.message });
  }
};

module.exports = { getAllServices, createService, updateService, deleteService };