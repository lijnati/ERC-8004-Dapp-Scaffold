import { expect } from "chai";
import { ethers } from "hardhat";

describe("ValidationRegistry", function () {
  it("records validation requests and results", async () => {
    const [owner, requester] = await ethers.getSigners();
    const Validation = await ethers.getContractFactory("ValidationRegistry");
    const validation = await Validation.deploy();

    const tx = await validation.connect(requester).requestValidation(owner.address, 1, "ipfs://job.json");
    await tx.wait();

    expect(await validation.getRequestCount()).to.equal(1);

    await expect(
      validation.connect(requester).recordValidation(0, "ipfs://result.json", 1)
    ).to.be.revertedWithCustomError(validation, "OwnableUnauthorizedAccount");

    await validation.recordValidation(0, "ipfs://result.json", 1);
    const request = await validation.getRequest(0);
    expect(request.resolved).to.equal(true);
  });
});
