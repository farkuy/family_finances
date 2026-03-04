import { CurrencyConverter, type Currency } from "../Currency/Currency.js";

export type FlowDirection = "income" | "assets" | "debts"
export type Owner = "anton" | "lubov"
export type Period =
    | "monthly"
    | "multi-month"
    | "yearly"
    | "one-time";


export class Income extends CurrencyConverter {
    converter: CurrencyConverter;

    constructor(
        readonly id: number,
        readonly userId: number,
        readonly quantity: number,
        readonly currency: Currency,
        readonly period: Period,
        readonly flow_direction: FlowDirection,
        readonly created_at: string,
    ) {
        super();
        this.converter = new CurrencyConverter();
    }

    convertToRub() {
        return this.converter?.convertTo(this.quantity, 'RUB', this.currency)
    }
}