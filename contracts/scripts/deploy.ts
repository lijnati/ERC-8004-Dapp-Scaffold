import { ethers } from "hardhat";

async function main() {
  const IdentityRegistry = await ethers.getContractFactory("IdentityRegistry");
  const ReputationRegistry = await ethers.getContractFactory("ReputationRegistry");
  const ValidationRegistry = await ethers.getContractFactory("ValidationRegistry");

  const identity = await IdentityRegistry.deploy();
  await identity.waitForDeployment();

  const reputation = await ReputationRegistry.deploy();
  await reputation.waitForDeployment();

  const validation = await ValidationRegistry.deploy();
  await validation.waitForDeployment();

  console.log("IdentityRegistry:", await identity.getAddress());
  console.log("ReputationRegistry:", await reputation.getAddress());
  console.log("ValidationRegistry:", await validation.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
