const hre = require("hardhat");

async function main() {
  const CertiChain = await hre.ethers.getContractFactory("CertiChain");
  const certichain = await CertiChain.deploy();

  await certichain.waitForDeployment();

  console.log("CertiChain deployed to:", await certichain.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
