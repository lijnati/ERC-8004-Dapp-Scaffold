export const identityRegistryAbi = [
  {
    type: "function",
    name: "registerAgent",
    stateMutability: "nonpayable",
    inputs: [{ name: "uri", type: "string" }],
    outputs: [{ name: "agentId", type: "uint256" }]
  },
  {
    type: "function",
    name: "setAgentURI",
    stateMutability: "nonpayable",
    inputs: [
      { name: "agentId", type: "uint256" },
      { name: "uri", type: "string" }
    ],
    outputs: []
  },
  {
    type: "function",
    name: "tokenURI",
    stateMutability: "view",
    inputs: [{ name: "tokenId", type: "uint256" }],
    outputs: [{ name: "uri", type: "string" }]
  },
  {
    type: "function",
    name: "ownerOf",
    stateMutability: "view",
    inputs: [{ name: "tokenId", type: "uint256" }],
    outputs: [{ name: "owner", type: "address" }]
  }
] as const;

export const reputationRegistryAbi = [
  {
    type: "function",
    name: "submitFeedback",
    stateMutability: "nonpayable",
    inputs: [
      { name: "agentRegistry", type: "address" },
      { name: "agentId", type: "uint256" },
      { name: "score", type: "int8" },
      { name: "metadataURI", type: "string" }
    ],
    outputs: []
  },
  {
    type: "function",
    name: "getFeedbackCount",
    stateMutability: "view",
    inputs: [
      { name: "agentRegistry", type: "address" },
      { name: "agentId", type: "uint256" }
    ],
    outputs: [{ name: "count", type: "uint256" }]
  }
] as const;

export const validationRegistryAbi = [
  {
    type: "function",
    name: "requestValidation",
    stateMutability: "nonpayable",
    inputs: [
      { name: "agentRegistry", type: "address" },
      { name: "agentId", type: "uint256" },
      { name: "jobURI", type: "string" }
    ],
    outputs: [{ name: "requestId", type: "uint256" }]
  },
  {
    type: "function",
    name: "recordValidation",
    stateMutability: "nonpayable",
    inputs: [
      { name: "requestId", type: "uint256" },
      { name: "resultURI", type: "string" },
      { name: "outcome", type: "uint8" }
    ],
    outputs: []
  }
] as const;
