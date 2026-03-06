import type { Currency } from "../Currency/Currency.js";

export class Wallet {
    constructor(
        readonly id: number,
        readonly userId: number,
        readonly quantity: number,
        readonly currency: Currency,
    ) { }

    static validate(quantity: number) {
        if (quantity < 0) {
            throw new Error("Quantity cannot be nefative");
        }
    }
}