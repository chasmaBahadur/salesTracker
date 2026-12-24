const Sales = require("./../models/salesModel");

exports.getAllSales = async (req, res, next) => {
  try {
    const { search } = req.query;
    let filter = {};

    if (search) {
      const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const searchExpression = new RegExp(escapedSearch, "i");

      filter = {
        $or: [
          { productName: searchExpression },
          { customer: searchExpression },
          { location: searchExpression },
        ],
      };
    }

    const sales = await Sales.find(filter);

    res
      .status(200)
      .json({ status: "success", results: sales.length, data: { sales } });
  } catch (err) {
    next(err);
  }
};

exports.createSale = async (req, res, next) => {
  try {
    const sale = await Sales.create(req.body);
    res.status(201).json({ status: "success", data: { sale } });
  } catch (err) {
    next(err);
  }
};

exports.getSale = async (req, res, next) => {
  try {
    const sales = await Sales.findById(req.params.id);

    if (!sales) {
      return res.status(404).json({
        status: "fail",
        message: "No sale found with that ID",
      });
    }

    res.status(200).json({ status: "success", data: { sales } });
  } catch (err) {
    next(err);
  }
};

exports.updateSale = async (req, res, next) => {
  try {
    const sales = await Sales.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!sales) {
      return res.status(404).json({
        status: "fail",
        message: "No sale found with that ID",
      });
    }

    res.status(200).json({ status: "success", data: { sales } });
  } catch (err) {
    next(err);
  }
};

exports.deleteSale = async (req, res, next) => {
  try {
    const sales = await Sales.findByIdAndDelete(req.params.id);

    if (!sales) {
      return res.status(404).json({
        status: "fail",
        message: "No sale found with that ID",
      });
    }

    res.status(200).json({ status: "success", data: null });
  } catch (err) {
    next(err);
  }
};
