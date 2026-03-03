import type { Currency } from "../../../entities/Currency/Currency.js";
import type { FlowDirection, Owner, Period } from "../../../entities/Income/Income.js";

export interface CreateIncomeDto {
    userId: number,
    quantity: number,
    currency: Currency,
    period: Period,
    target: Owner[],
    flow_direction: FlowDirection,
}

export type IncomeId = number;