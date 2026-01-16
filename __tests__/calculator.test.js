import { divide } from '../src/calculator.js';

describe('divide', () => {
    it('works with negative numbers', () => {
        expect(divide(-4, -2)).toBe(2);
    });

    it('throws when dividing by zero', () => {
        expect(() => divide(4, 0)).toThrow('Division by zero is not allowed');
    });

    it('throws for NaN inputs', () => {
        expect(() => divide(NaN, 2)).toThrow('Arguments cannot be NaN');
    });

    it('throws for non-number inputs', () => {
        expect(() => divide('2', 3)).toThrow('Both arguments must be numbers');
        expect(() => divide(2, '3')).toThrow('Both arguments must be numbers');
    });

    it('throws for undefined', () => {
        expect(() => divide(undefined, 2)).toThrow('Both arguments must be numbers');
        expect(() => divide(2, undefined)).toThrow('Both arguments must be numbers');
    });

    it('throws for null', () => {
        expect(() => divide(2, null)).toThrow('Both arguments must be numbers');
    });

    it('divides positive numbers', () => {
        expect(divide(9, 3)).toBe(3);
    });

});