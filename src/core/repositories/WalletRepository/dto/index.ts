import type { Currency } from "../../../entities/Currency/Currency.js"

export interface WalletDto {
    userId: number,
    quantity: number,
    currency: Currency,
}

export type WalletId = number