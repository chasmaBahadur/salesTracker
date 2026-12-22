const Sales = require("./../models/salesModel");

exports.getAllSales = async (req, res) => {
  try {
    const sales = await Sales.find();

    res
      .status(200)
      .json({ status: "success", results: sales.length, data: { sales } });
  } catch (err) {
    res.status(500).json({ status: "fail", message: err });
  }
};

exports.createSale = async (req, res) => {
  try {
    const sale = await Sales.create(req.body);
    res.status(201).json({ status: "success", data: { sale } });
  } catch (err) {
    res.status(500).json({ status: "fail", message: err });
  }
};

exports.getSale = async (req, res) => {
  try {
    const sales = await Sales.findById(req.params.id);

    res.status(200).json({ status: "success", data: { sales } });
  } catch (err) {
    res.status(500).json({ status: "fail", message: err });
  }
};

exports.updateSale = async (req, res) => {
  try {
    const sales = await Sales.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    res.status(200).json({ status: "success", data: { sales } });
  } catch (err) {
    res.status(500).json({ status: "fail", message: err });
  }
};

exports.deleteSale = async (req, res) => {
  try {
    await Sales.findByIdAndDelete(req.params.id);

    res.status(200).json({ status: "success", data: null });
  } catch (err) {
    res.status(500).json({ status: "fail", message: err });
  }
};
