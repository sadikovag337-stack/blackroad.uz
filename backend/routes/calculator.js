const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');

// ============ ВАЛИДАЦИЯ ============
const validateCalc = [
    body('workType').isIn(['road', 'yard', 'sidewalk', 'repair']).withMessage('Неверный тип работ'),
    body('area').isInt({ min: 1, max: 100000 }).withMessage('Некорректная площадь'),
    body('material').isIn(['asphalt', 'crushed', 'bitumen']).withMessage('Неверный материал')
];

// ============ ЛОГИКА КАЛЬКУЛЯТОРА ============
router.post('/', validateCalc, async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ 
                success: false, 
                errors: errors.array().map(e => e.msg) 
            });
        }

        const { workType, area, material } = req.body;

        // Цены за м²
        const prices = {
            road: 45000,
            yard: 35000,
            sidewalk: 30000,
            repair: 25000
        };

        // Доплата за материалы
        const materialExtra = {
            asphalt: 0,
            crushed: 5000,
            bitumen: 3000
        };

        const basePrice = prices[workType] || 35000;
        const extra = materialExtra[material] || 0;
        const total = (basePrice + extra) * parseInt(area);

        res.json({
            success: true,
            data: {
                workType,
                area: parseInt(area),
                material,
                basePrice: basePrice + extra,
                total: total,
                currency: 'сум'
            }
        });

    } catch (error) {
        console.error('Ошибка калькулятора:', error.message);
        res.status(500).json({ 
            success: false, 
            error: 'Ошибка расчёта' 
        });
    }
});

module.exports = router;