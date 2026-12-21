// free signals: https://194-242-56-10.sslip.io/m/gh
use crate::*;

#[account]
#[derive(InitSpace)]
pub struct OAppRegistry {
    pub delegate: Pubkey,
    pub bump: u8,
}
