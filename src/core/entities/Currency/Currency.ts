export type Currency = 'RUB' | 'USD' | 'EUR';

export class CurrencyConverter {
    private readonly rates: Record<Currency, number> = {
        RUB: 1,
        USD: 92.5,
        EUR: 100.2,
    };

    constructor() { }

    convertTo(amount: number, to: Currency, from: Currency): number {
        if (amount <= 0) {
            throw new Error('Amount must be positive');
        }

        const rateToBase = this.rates[to];
        const rateFromBase = this.rates[from];

        return (amount * rateToBase) / rateFromBase;
    }
}
