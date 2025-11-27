const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("HumanProofSBT", function () {
  let contract, owner, user;

  beforeEach(async () => {
    [owner, user] = await ethers.getSigners();
    const SBT = await ethers.getContractFactory("HumanProofSBT");
    contract = await SBT.deploy();
  });

  it("permite verificación una sola vez", async function () {
    await contract.connect(user).verifyHuman();
    expect(await contract.balanceOf(user.address)).to.equal(1);

    await expect(
      contract.connect(user).verifyHuman()
    ).to.be.revertedWith("Already verified");
  });

  it("bloquea transferencias", async function () {
    await contract.connect(user).verifyHuman();

    await expect(
      contract.connect(user).transferFrom(user.address, owner.address, 1)
    ).to.be.revertedWith("Soulbound: non-transferable");
  });
});
