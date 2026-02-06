import { expect } from "chai";
import { ethers } from "hardhat";

describe("ReputationRegistry", function () {
  it("stores feedback", async () => {
    const [reviewer] = await ethers.getSigners();
    const Reputation = await ethers.getContractFactory("ReputationRegistry");
    const reputation = await Reputation.deploy();

    await reputation.submitFeedback(reviewer.address, 1, 5, "ipfs://feedback.json");
    expect(await reputation.getFeedbackCount(reviewer.address, 1)).to.equal(1);
  });
});
