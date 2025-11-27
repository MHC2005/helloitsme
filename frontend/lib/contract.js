import { ethers } from "ethers";

export const CONTRACT_ADDRESS = "CONTRACT_ADDRESS_HERE";

export function getContract(providerOrSigner) {
  const abi = require("../public/abi.json").abi;
  return new ethers.Contract(CONTRACT_ADDRESS, abi, providerOrSigner);
}
