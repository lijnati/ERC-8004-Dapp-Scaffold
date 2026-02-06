import { expect } from "chai";
import { ethers } from "hardhat";

describe("IdentityRegistry", function () {
  it("registers agent and sets URI", async () => {
    const [owner] = await ethers.getSigners();
    const Registry = await ethers.getContractFactory("IdentityRegistry");
    const registry = await Registry.deploy();

    const tx = await registry.registerAgent("ipfs://agent.json");
    await tx.wait();

    expect(await registry.ownerOf(1)).to.equal(owner.address);
    expect(await registry.tokenURI(1)).to.equal("ipfs://agent.json");
  });

  it("prevents non-owner URI update", async () => {
    const [owner, other] = await ethers.getSigners();
    const Registry = await ethers.getContractFactory("IdentityRegistry");
    const registry = await Registry.deploy();
    await registry.registerAgent("ipfs://agent.json");

    await expect(registry.connect(other).setAgentURI(1, "ipfs://new.json")).to.be.revertedWith(
      "Not authorized"
    );
    await expect(registry.connect(owner).setAgentURI(1, "ipfs://new.json")).to.not.be.reverted;
  });
});
