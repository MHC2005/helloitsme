# helloitsme — HumanProof SBT

HumanProof is a simple human-verification dApp based on Soulbound Tokens (SBT).  
Each user can verify themselves once by minting a non-transferable token that proves the wallet belongs to a real person.  
This project demonstrates core Web3 concepts in a clean and minimal implementation suitable for a developer portfolio.

---

## Overview

This repository showcases:

- Decentralized identity
- Soulbound tokens (non-transferable NFTs)
- On-chain access control
- Secure smart contract design
- Hardhat testing and deployment workflow
- Minimal and readable Web3 architecture

The smart contract `HumanProofSBT` allows users to mint a single SBT that cannot be transferred or approved.  
Any application can then use `isHuman(address)` to gate access to features and prevent bots.

---

## Technologies Used

- Solidity (0.8.x)
- Hardhat
- Ethers.js
- OpenZeppelin Contracts
- Node.js

---

## Installation

```bash
npm install
