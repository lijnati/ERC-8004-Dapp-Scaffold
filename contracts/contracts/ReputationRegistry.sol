// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract ReputationRegistry {
    struct Feedback {
        address reviewer;
        int8 score;
        string metadataURI;
        uint256 timestamp;
    }

    mapping(bytes32 => Feedback[]) private _feedback;

    event FeedbackSubmitted(
        address indexed agentRegistry,
        uint256 indexed agentId,
        address indexed reviewer,
        int8 score,
        string metadataURI
    );

    function submitFeedback(
        address agentRegistry,
        uint256 agentId,
        int8 score,
        string calldata metadataURI
    ) external {
        bytes32 key = _key(agentRegistry, agentId);
        _feedback[key].push(
            Feedback({
                reviewer: msg.sender,
                score: score,
                metadataURI: metadataURI,
                timestamp: block.timestamp
            })
        );
        emit FeedbackSubmitted(agentRegistry, agentId, msg.sender, score, metadataURI);
    }

    function getFeedbackCount(address agentRegistry, uint256 agentId) external view returns (uint256) {
        return _feedback[_key(agentRegistry, agentId)].length;
    }

    function getFeedbackAt(
        address agentRegistry,
        uint256 agentId,
        uint256 index
    ) external view returns (Feedback memory) {
        return _feedback[_key(agentRegistry, agentId)][index];
    }

    function _key(address agentRegistry, uint256 agentId) private pure returns (bytes32) {
        return keccak256(abi.encodePacked(agentRegistry, agentId));
    }
}
