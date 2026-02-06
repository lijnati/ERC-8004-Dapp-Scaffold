"use client";

import { useEffect, useMemo, useState } from "react";
import {
  useAccount,
  useChainId,
  useConnect,
  useDisconnect,
  useReadContract,
  useWriteContract
} from "wagmi";
import { injected } from "wagmi/connectors";
import {
  identityRegistryAbi,
  reputationRegistryAbi,
  validationRegistryAbi
} from "@/lib/abis";
import { fetchRegistration } from "@/lib/agent";
import { getRegistryAddresses } from "@/lib/contracts";

export default function HomePage() {
  const chainId = useChainId();
  const addresses = useMemo(() => getRegistryAddresses(chainId), [chainId]);
  const { address, isConnected } = useAccount();
  const { connect, isPending: connectPending } = useConnect();
  const { disconnect } = useDisconnect();
  const { writeContractAsync, isPending: txPending } = useWriteContract();

  const [agentIdInput, setAgentIdInput] = useState("");
  const [registrationUriInput, setRegistrationUriInput] = useState("");
  const [updateUriInput, setUpdateUriInput] = useState("");
  const [feedbackScore, setFeedbackScore] = useState("1");
  const [feedbackUri, setFeedbackUri] = useState("");
  const [jobUri, setJobUri] = useState("");
  const [lastTxHash, setLastTxHash] = useState<string | null>(null);
  const [registration, setRegistration] = useState<any>(null);

  const agentId = agentIdInput ? BigInt(agentIdInput) : undefined;

  const { data: agentUri } = useReadContract({
    abi: identityRegistryAbi,
    address: addresses?.identity,
    functionName: "tokenURI",
    args: agentId ? [agentId] : undefined,
    query: {
      enabled: Boolean(agentId && addresses?.identity)
    }
  });

  useEffect(() => {
    let mounted = true;
    fetchRegistration(agentUri as string | undefined).then((data) => {
      if (mounted) setRegistration(data);
    });
    return () => {
      mounted = false;
    };
  }, [agentUri]);

  const handleRegister = async () => {
    if (!addresses?.identity || !registrationUriInput) return;
    const hash = await writeContractAsync({
      address: addresses.identity,
      abi: identityRegistryAbi,
      functionName: "registerAgent",
      args: [registrationUriInput]
    });
    setLastTxHash(hash);
  };

  const handleUpdateUri = async () => {
    if (!addresses?.identity || !agentId || !updateUriInput) return;
    const hash = await writeContractAsync({
      address: addresses.identity,
      abi: identityRegistryAbi,
      functionName: "setAgentURI",
      args: [agentId, updateUriInput]
    });
    setLastTxHash(hash);
  };

  const handleFeedback = async () => {
    if (!addresses?.reputation || !addresses?.identity || !agentId || !feedbackUri) return;
    const hash = await writeContractAsync({
      address: addresses.reputation,
      abi: reputationRegistryAbi,
      functionName: "submitFeedback",
      args: [addresses.identity, agentId, Number(feedbackScore), feedbackUri]
    });
    setLastTxHash(hash);
  };

  const handleValidationRequest = async () => {
    if (!addresses?.validation || !addresses?.identity || !agentId || !jobUri) return;
    const hash = await writeContractAsync({
      address: addresses.validation,
      abi: validationRegistryAbi,
      functionName: "requestValidation",
      args: [addresses.identity, agentId, jobUri]
    });
    setLastTxHash(hash);
  };

  return (
    <main className="page">
      <section className="hero">
        <span className="pill">ERC-8004 Agent Registry</span>
        <h1>Register, review, and validate AI agents on-chain.</h1>
        <p>
          This dapp wires the ERC-8004 Identity, Reputation, and Validation registries into a
          single workflow. Point it at your deployed contracts and start minting agent identities.
        </p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          {isConnected ? (
            <button className="btn" onClick={() => disconnect()}>
              Disconnect {address?.slice(0, 6)}...
            </button>
          ) : (
            <button
              className="btn primary"
              onClick={() => connect({ connector: injected() })}
              disabled={connectPending}
            >
              {connectPending ? "Connecting..." : "Connect Wallet"}
            </button>
          )}
          <span className="pill">Chain ID: {chainId ?? "—"}</span>
          {addresses ? (
            <span className="pill mono">Identity: {addresses.identity.slice(0, 10)}...</span>
          ) : (
            <span className="pill">Set addresses in `web/src/lib/contracts.ts`</span>
          )}
        </div>
        {lastTxHash && <div className="pill mono">Last tx: {lastTxHash}</div>}
      </section>

      <section className="split">
        <div className="card">
          <h3>Load Agent</h3>
          <input
            className="btn"
            style={{ width: "100%" }}
            placeholder="Agent ID"
            value={agentIdInput}
            onChange={(event) => setAgentIdInput(event.target.value)}
          />
          <div className="pill mono">URI: {agentUri ?? "—"}</div>
          {registration ? (
            <div style={{ display: "grid", gap: 8 }}>
              <div className="pill">Name: {registration.name ?? "Unknown"}</div>
              <div className="pill">Description: {registration.description ?? "—"}</div>
              <div className="pill">Capabilities: {(registration.capabilities || []).join(", ")}</div>
            </div>
          ) : (
            <div className="pill">No registration loaded yet.</div>
          )}
        </div>

        <div className="card">
          <h3>Register Agent</h3>
          <input
            className="btn"
            style={{ width: "100%" }}
            placeholder="Registration JSON URI"
            value={registrationUriInput}
            onChange={(event) => setRegistrationUriInput(event.target.value)}
          />
          <button className="btn primary" onClick={handleRegister} disabled={txPending}>
            {txPending ? "Submitting..." : "Register"}
          </button>
          <h3>Update Agent URI</h3>
          <input
            className="btn"
            style={{ width: "100%" }}
            placeholder="New URI"
            value={updateUriInput}
            onChange={(event) => setUpdateUriInput(event.target.value)}
          />
          <button className="btn" onClick={handleUpdateUri} disabled={txPending}>
            Update URI
          </button>
        </div>
      </section>

      <section className="card-grid">
        <div className="card">
          <h3>Submit Reputation</h3>
          <input
            className="btn"
            style={{ width: "100%" }}
            placeholder="Score (-10 to 10)"
            value={feedbackScore}
            onChange={(event) => setFeedbackScore(event.target.value)}
          />
          <input
            className="btn"
            style={{ width: "100%" }}
            placeholder="Feedback metadata URI"
            value={feedbackUri}
            onChange={(event) => setFeedbackUri(event.target.value)}
          />
          <button className="btn" onClick={handleFeedback} disabled={txPending}>
            Submit Feedback
          </button>
        </div>

        <div className="card">
          <h3>Request Validation</h3>
          <input
            className="btn"
            style={{ width: "100%" }}
            placeholder="Job request URI"
            value={jobUri}
            onChange={(event) => setJobUri(event.target.value)}
          />
          <button className="btn" onClick={handleValidationRequest} disabled={txPending}>
            Request Validation
          </button>
        </div>
      </section>
    </main>
  );
}
