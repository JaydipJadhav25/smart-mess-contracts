// scripts/deploy.js
const hre = require("hardhat");

async function main() {
  const [deployer] = await hre.ethers.getSigners(); // Get your wallet (signer)
  console.log("Deploying contracts with the account:", deployer.address);

  // Get the contract factory for your contract (e.g., MyContract.sol)
  const SmartMessContract = await hre.ethers.getContractFactory("SmartMessContract");

  // Deploy the contract (pass constructor arguments if any)
  const messContract = await SmartMessContract.deploy(); // Replace with actual args

  await messContract.waitForDeployment(); // Wait for deployment to finish

  console.log("MyContract deployed to:", await messContract.getAddress());
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
