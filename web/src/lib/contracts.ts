export type RegistryAddresses = {
  identity: `0x${string}`;
  reputation: `0x${string}`;
  validation: `0x${string}`;
};

export const REGISTRY_ADDRESSES: Record<number, RegistryAddresses> = {
  31337: {
    identity: "0x0000000000000000000000000000000000000000",
    reputation: "0x0000000000000000000000000000000000000000",
    validation: "0x0000000000000000000000000000000000000000"
  },
  11155111: {
    identity: "0x0000000000000000000000000000000000000000",
    reputation: "0x0000000000000000000000000000000000000000",
    validation: "0x0000000000000000000000000000000000000000"
  }
};

export function getRegistryAddresses(chainId?: number) {
  if (!chainId) return null;
  return REGISTRY_ADDRESSES[chainId] ?? null;
}
