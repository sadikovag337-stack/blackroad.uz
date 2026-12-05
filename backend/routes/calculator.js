'use strict';

const express = require('express');
const { calculate } = require('../lib/pricing');

const router = express.Router();

function calculatorHandler(req, res) {
    const result = calculate(req.body);
    if (!result.ok) {
        return res.status(400).json({ success: false, error: result.errors[0], errors: result.errors, code: result.codes[0] });
    }
    return res.json({ success: true, data: result.data });
}

router.post('/', calculatorHandler);

module.exports = router;
module.exports.calculatorHandler = calculatorHandler;
