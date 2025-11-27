// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";

contract HumanProofSBT is ERC721 {

    uint256 public tokenIdCounter;

    constructor() ERC721("HumanProof", "HUMAN") {}

    // Mint único por address
    function verifyHuman() external {
        require(balanceOf(msg.sender) == 0, "Already verified");
        tokenIdCounter++;
        _mint(msg.sender, tokenIdCounter);
    }

    // Verificación rápida
    function isHuman(address user) external view returns (bool) {
        return balanceOf(user) > 0;
    }

    // --- SBT behavior (OZ v5 compatible) ---

    // Evita transferencias en _update()
    function _update(address to, uint256 tokenId, address auth)
        internal
        override
        returns (address)
    {
        address from = _ownerOf(tokenId);

        // si from no es cero => es transferencia => prohibida
        if (from != address(0) && to != address(0)) {
            revert("Soulbound: non-transferable");
        }

        return super._update(to, tokenId, auth);
    }

    // Desactivar approvals
    function approve(address, uint256) public pure override {
        revert("Soulbound: approvals disabled");
    }

    function setApprovalForAll(address, bool) public pure override {
        revert("Soulbound: approvals disabled");
    }
}
