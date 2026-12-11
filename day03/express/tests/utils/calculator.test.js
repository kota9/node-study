import { describe, test, expect } from '@jest/globals';

import {
    add,
    multiply
} from '../../src/utils/calculator.js';

describe('Calculator 테스트', () => {

    test('두 숫자를 더한다', () => {

        const result = add(10, 20);

        expect(result).toBe(30);

    });

    test('두 숫자를 곱한다', () => {

        const result = multiply(10, 20);

        expect(result).toBe(200);

    });

});