'use strict';

// Цена за 1 м² в сумах
const WORK_PRICES = {
    road: 45000,
    yard: 35000,
    sidewalk: 30000,
    repair: 25000
};

// Доплата за материал, сум/м²
const MATERIAL_EXTRA = {
    asphalt: 0,
    crushed: 5000,
    bitumen: 3000
};

const MAX_AREA = 100000;

/**
 * Валидирует вход и считает стоимость.
 * Возвращает { ok: true, data } или { ok: false, errors: [], codes: [] }.
 * errors — тексты на русском, codes — стабильные коды для перевода на клиенте.
 */
function calculate(input) {
    const { workType, material } = input || {};
    const errors = [];
    const codes = [];

    const areaNum = Number(input && input.area);
    const areaOk = Number.isInteger(areaNum) && areaNum >= 1 && areaNum <= MAX_AREA;

    const fail = (code, message) => { codes.push(code); errors.push(message); };

    if (!Object.prototype.hasOwnProperty.call(WORK_PRICES, workType)) fail('bad_work_type', 'Неверный тип работ');
    if (!Object.prototype.hasOwnProperty.call(MATERIAL_EXTRA, material)) fail('bad_material', 'Неверный материал');
    if (!areaOk) fail('bad_area', `Площадь должна быть целым числом от 1 до ${MAX_AREA}`);

    if (errors.length) return { ok: false, errors, codes };

    const pricePerM2 = WORK_PRICES[workType] + MATERIAL_EXTRA[material];
    return {
        ok: true,
        data: {
            workType,
            material,
            area: areaNum,
            basePrice: pricePerM2,
            total: pricePerM2 * areaNum,
            currency: 'сум'
        }
    };
}

module.exports = { calculate, WORK_PRICES, MATERIAL_EXTRA, MAX_AREA };
