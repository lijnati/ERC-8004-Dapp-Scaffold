// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract IdentityRegistry is ERC721URIStorage, Ownable {
    uint256 private _nextId = 1;

    struct Metadata {
        bytes32 key;
        string value;
    }

    mapping(uint256 => mapping(bytes32 => string)) private _metadata;

    event AgentRegistered(uint256 indexed agentId, address indexed owner, string uri);
    event AgentURIUpdated(uint256 indexed agentId, string uri);
    event AgentMetadataUpdated(uint256 indexed agentId, bytes32 indexed key, string value);

    constructor() ERC721("ERC-8004 Agent Identity", "AGENT") Ownable(msg.sender) {}

    function registerAgent(string calldata uri) external returns (uint256 agentId) {
        agentId = _nextId++;
        _safeMint(msg.sender, agentId);
        _setTokenURI(agentId, uri);
        emit AgentRegistered(agentId, msg.sender, uri);
    }

    function setAgentURI(uint256 agentId, string calldata uri) external {
        require(_isApprovedOrOwner(msg.sender, agentId), "Not authorized");
        _setTokenURI(agentId, uri);
        emit AgentURIUpdated(agentId, uri);
    }

    function setMetadata(uint256 agentId, bytes32 key, string calldata value) external {
        require(_isApprovedOrOwner(msg.sender, agentId), "Not authorized");
        _metadata[agentId][key] = value;
        emit AgentMetadataUpdated(agentId, key, value);
    }

    function getMetadata(uint256 agentId, bytes32 key) external view returns (string memory) {
        return _metadata[agentId][key];
    }
}
