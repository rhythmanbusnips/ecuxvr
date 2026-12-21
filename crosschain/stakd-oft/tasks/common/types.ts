// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { decode } from '@coral-xyz/anchor/dist/cjs/utils/bytes/bs58'
import { Keypair, PublicKey } from '@solana/web3.js'
import { CLIArgumentType } from 'hardhat/types'

export const keyPair: CLIArgumentType<Keypair> = {
    name: 'keyPair',
    parse(name: string, value: string) {
        return Keypair.fromSecretKey(decode(value))
    },
    validate() {},
}

export const publicKey: CLIArgumentType<PublicKey> = {
    name: 'keyPair',
    parse(name: string, value: string) {
        return new PublicKey(value)
    },
    validate() {},
}

export interface SendResult {
    txHash: string // EVM: receipt.transactionHash, Solana: base58 sig
    scanLink: string // LayerZeroScan link for cross-chain tracking
}
