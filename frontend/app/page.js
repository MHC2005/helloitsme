"use client";

import { useState } from "react";
import { ethers } from "ethers";
import { getContract } from "../lib/contract";

export default function Home() {
  const [account, setAccount] = useState(null);
  const [isHuman, setIsHuman] = useState(null);
  const [loading, setLoading] = useState(false);

  async function connectWallet() {
    if (!window.ethereum) {
      alert("Please install MetaMask");
      return;
    }

    const accounts = await window.ethereum.request({
      method: "eth_requestAccounts"
    });

    setAccount(accounts[0]);

    const provider = new ethers.BrowserProvider(window.ethereum);
    const contract = getContract(provider);

    const verified = await contract.isHuman(accounts[0]);
    setIsHuman(verified);
  }

  async function verify() {
    setLoading(true);

    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const contract = getContract(signer);

      const tx = await contract.verifyHuman();
      await tx.wait();

      setIsHuman(true);
    } catch (error) {
      console.error(error);
      alert("Verification failed or already verified");
    }

    setLoading(false);
  }

  return (
    <main style={{ maxWidth: 600, margin: "0 auto", paddingTop: 50 }}>
      <h1>HumanProof – Soulbound Verification</h1>

      {!account && (
        <button onClick={connectWallet} style={{ padding: 10, marginTop: 20 }}>
          Connect Wallet
        </button>
      )}

      {account && (
        <div style={{ marginTop: 20 }}>
          <p>Connected as: {account}</p>

          {isHuman === false && (
            <button
              onClick={verify}
              disabled={loading}
              style={{
                padding: 10,
                background: "#333",
                color: "white",
                marginTop: 20
              }}
            >
              {loading ? "Verifying..." : "Verify Me"}
            </button>
          )}

          {isHuman === true && (
            <p style={{ marginTop: 20, color: "green" }}>
              You are verified as a human.
            </p>
          )}
        </div>
      )}
    </main>
  );
}
