import type { Wallet } from "../../entities/Wallet/Wallet.js";
import type { UserIdDto } from "../UserRepository/dto/index.js";
import type { WalletDto, WalletId } from "./dto/index.js";

export interface WalletRepository {
    create: (dto: WalletDto) => Promise<Wallet>,
    update: (id: WalletId, dto: WalletDto) => Promise<Wallet>,
    get: (id: WalletId, userId: UserIdDto) => Promise<Wallet>,
    delete: (id: WalletId, userId: UserIdDto) => Promise<void>,
}