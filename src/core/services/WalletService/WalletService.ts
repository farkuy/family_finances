import { NotFoundError } from "../../../plugins/errorHandler/errors.js";
import { Wallet } from "../../entities/Wallet/Wallet.js";
import type { UserIdDto } from "../../repositories/UserRepository/dto/index.js";
import type { WalletDto, WalletId } from "../../repositories/WalletRepository/dto/index.js";
import type { WalletRepository } from "../../repositories/WalletRepository/WalletRepository.js";
import type { UserService } from "../UserService/UserService.js";

export class WalletService {
    constructor(
        readonly walletRepository: WalletRepository,
        readonly userService?: UserService
    ) { }

    async create(walletData: WalletDto): Promise<Wallet> {
        Wallet.validate(walletData.quantity);
        await this.userService?.getUserOrFail(walletData.userId);

        return await this.walletRepository.create(walletData)
    }

    async update(id: WalletId, walletData: WalletDto): Promise<Wallet> {
        const curWallet = await this.get(id, walletData.userId)
        if (!curWallet) {
            throw new NotFoundError(`User with id = ${walletData.userId} not found wallet with id = ${id}`)
        }
        if (curWallet.currency !== walletData.currency) {
            throw new NotFoundError(`Currency not matched`)
        }

        const quantity = curWallet.quantity + walletData.quantity
        return await this.walletRepository.update(id, { ...walletData, quantity })
    }

    async get(id: WalletId, userId: UserIdDto) {
        await this.userService?.getUserOrFail(userId);

        const wallet = await this.walletRepository.get(id, userId)
        if (!wallet) {
            throw new NotFoundError(`User with id = ${userId} not found this wallet`)
        }

        return wallet
    }

    async delete(id: WalletId, userId: UserIdDto): Promise<void> {
        await this.walletRepository.delete(id, userId)
    }
}