// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/Ownable.sol";

contract ValidationRegistry is Ownable {
    struct ValidationRequest {
        address requester;
        address agentRegistry;
        uint256 agentId;
        string jobURI;
        uint256 createdAt;
        bool resolved;
        string resultURI;
        uint8 outcome;
        address resolver;
    }

    ValidationRequest[] private _requests;

    event ValidationRequested(
        uint256 indexed requestId,
        address indexed agentRegistry,
        uint256 indexed agentId,
        address requester,
        string jobURI
    );
    event ValidationRecorded(uint256 indexed requestId, address indexed resolver, uint8 outcome, string resultURI);

    constructor() Ownable(msg.sender) {}

    function requestValidation(
        address agentRegistry,
        uint256 agentId,
        string calldata jobURI
    ) external returns (uint256 requestId) {
        requestId = _requests.length;
        _requests.push(
            ValidationRequest({
                requester: msg.sender,
                agentRegistry: agentRegistry,
                agentId: agentId,
                jobURI: jobURI,
                createdAt: block.timestamp,
                resolved: false,
                resultURI: "",
                outcome: 0,
                resolver: address(0)
            })
        );
        emit ValidationRequested(requestId, agentRegistry, agentId, msg.sender, jobURI);
    }

    function recordValidation(uint256 requestId, string calldata resultURI, uint8 outcome) external onlyOwner {
        ValidationRequest storage request = _requests[requestId];
        require(!request.resolved, "Already resolved");
        request.resolved = true;
        request.resultURI = resultURI;
        request.outcome = outcome;
        request.resolver = msg.sender;
        emit ValidationRecorded(requestId, msg.sender, outcome, resultURI);
    }

    function getRequestCount() external view returns (uint256) {
        return _requests.length;
    }

    function getRequest(uint256 requestId) external view returns (ValidationRequest memory) {
        return _requests[requestId];
    }
}
