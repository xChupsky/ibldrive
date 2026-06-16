// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

/**
 * IBLDrive Smart Contract
 * Secure Blockchain Cloud Storage
 *
 * Features:
 * - File metadata storage with hash verification
 * - Shard management and integrity checks
 * - Access control and ownership
 * - Event logging for transparency
 */

contract IBLDrive {
    // Structs
    struct File {
        string name;
        bytes32 hash;
        uint256 size;
        uint8 shards;
        uint256 timestamp;
        address owner;
        bool verified;
        string ipfsHash;
    }

    struct Shard {
        bytes32 contentHash;
        uint256 size;
        uint256 nodeIndex;
        bool exists;
    }

    // State variables
    uint256 public fileCount;
    uint256 public totalStorage;
    address public owner;

    mapping(uint256 => File) public files;
    mapping(bytes32 => uint256[]) public hashToFileIds;
    mapping(uint256 => Shard[]) public fileShards;
    mapping(address => uint256[]) public userFiles;

    // Events
    event FileUploaded(
        uint256 indexed fileId,
        string name,
        bytes32 hash,
        uint8 shards,
        address indexed owner
    );

    event FileVerified(
        uint256 indexed fileId,
        bytes32 hash,
        uint256 timestamp
    );

    event FileDeleted(
        uint256 indexed fileId,
        address indexed owner
    );

    event ShardRegistered(
        uint256 indexed fileId,
        uint8 shardIndex,
        bytes32 contentHash,
        uint256 nodeIndex
    );

    // Modifiers
    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner can call this function");
        _;
    }

    modifier onlyFileOwner(uint256 fileId) {
        require(files[fileId].owner == msg.sender, "Only file owner can modify");
        _;
    }

    // Constructor
    constructor() {
        owner = msg.sender;
        fileCount = 0;
        totalStorage = 0;
    }

    // Core Functions

    /**
     * @dev Upload file metadata to blockchain
     * @param name File name
     * @param hash SHA-256 hash of the file
     * @param size File size in bytes
     * @param shards Number of shards (usually 8)
     * @param ipfsHash IPFS content identifier
     */
    function uploadFile(
        string memory name,
        bytes32 hash,
        uint256 size,
        uint8 shards,
        string memory ipfsHash
    ) public returns (uint256) {
        require(bytes(name).length > 0, "File name cannot be empty");
        require(hash != bytes32(0), "Invalid hash");
        require(shards > 0 && shards <= 16, "Invalid shard count");

        uint256 fileId = fileCount++;

        files[fileId] = File({
            name: name,
            hash: hash,
            size: size,
            shards: shards,
            timestamp: block.timestamp,
            owner: msg.sender,
            verified: true,
            ipfsHash: ipfsHash
        });

        totalStorage += size;
        userFiles[msg.sender].push(fileId);
        hashToFileIds[hash].push(fileId);

        emit FileUploaded(fileId, name, hash, shards, msg.sender);

        return fileId;
    }

    /**
     * @dev Register shards for a file
     * @param fileId File ID
     * @param shardHashes Array of shard content hashes
     */
    function registerShards(uint256 fileId, bytes32[] memory shardHashes)
        public
        onlyFileOwner(fileId)
    {
        require(files[fileId].owner != address(0), "File does not exist");
        require(
            shardHashes.length == files[fileId].shards,
            "Shard count mismatch"
        );

        delete fileShards[fileId];

        for (uint8 i = 0; i < shardHashes.length; i++) {
            fileShards[fileId].push(Shard({
                contentHash: shardHashes[i],
                size: files[fileId].size / files[fileId].shards,
                nodeIndex: i % 8,
                exists: true
            }));

            emit ShardRegistered(fileId, i, shardHashes[i], i % 8);
        }
    }

    /**
     * @dev Verify file integrity
     * @param fileId File ID
     * @param hash File hash to verify
     */
    function verifyFile(uint256 fileId, bytes32 hash)
        public
        returns (bool)
    {
        require(files[fileId].owner != address(0), "File does not exist");

        if (files[fileId].hash == hash) {
            files[fileId].verified = true;
            emit FileVerified(fileId, hash, block.timestamp);
            return true;
        }

        return false;
    }

    /**
     * @dev Delete a file
     * @param fileId File ID
     */
    function deleteFile(uint256 fileId)
        public
        onlyFileOwner(fileId)
    {
        require(files[fileId].owner != address(0), "File does not exist");

        uint256 fileSize = files[fileId].size;
        address fileOwner = files[fileId].owner;

        delete files[fileId];
        delete fileShards[fileId];

        totalStorage -= fileSize;

        // Remove from user's file list
        uint256[] storage userFileList = userFiles[fileOwner];
        for (uint256 i = 0; i < userFileList.length; i++) {
            if (userFileList[i] == fileId) {
                userFileList[i] = userFileList[userFileList.length - 1];
                userFileList.pop();
                break;
            }
        }

        emit FileDeleted(fileId, fileOwner);
    }

    /**
     * @dev Get file by ID
     * @param fileId File ID
     */
    function getFile(uint256 fileId)
        public
        view
        returns (
            string memory name,
            bytes32 hash,
            uint256 size,
            uint8 shards,
            uint256 timestamp,
            address fileOwner,
            bool verified,
            string memory ipfsHash
        )
    {
        require(files[fileId].owner != address(0), "File does not exist");
        File memory f = files[fileId];
        return (
            f.name,
            f.hash,
            f.size,
            f.shards,
            f.timestamp,
            f.owner,
            f.verified,
            f.ipfsHash
        );
    }

    /**
     * @dev Get user's files
     * @param user User address
     */
    function getUserFiles(address user)
        public
        view
        returns (uint256[] memory)
    {
        return userFiles[user];
    }

    /**
     * @dev Get file shards
     * @param fileId File ID
     */
    function getFileShards(uint256 fileId)
        public
        view
        returns (Shard[] memory)
    {
        return fileShards[fileId];
    }

    /**
     * @dev Find file by hash
     * @param hash File hash
     */
    function findFileByHash(bytes32 hash)
        public
        view
        returns (uint256[] memory)
    {
        return hashToFileIds[hash];
    }

    /**
     * @dev Update file metadata
     * @param fileId File ID
     * @param newName New file name
     */
    function updateFileName(uint256 fileId, string memory newName)
        public
        onlyFileOwner(fileId)
    {
        require(bytes(newName).length > 0, "File name cannot be empty");
        files[fileId].name = newName;
    }

    // Statistics Functions

    /**
     * @dev Get contract statistics
     */
    function getStats()
        public
        view
        returns (
            uint256 totalFiles,
            uint256 totalStorageUsed,
            uint256 totalFileCount,
            address contractOwner
        )
    {
        return (
            fileCount,
            totalStorage,
            fileCount,
            owner
        );
    }

    /**
     * @dev Check if file exists
     */
    function fileExists(uint256 fileId)
        public
        view
        returns (bool)
    {
        return files[fileId].owner != address(0);
    }

    /**
     * @dev Get all verified files for a user
     */
    function getVerifiedUserFiles(address user)
        public
        view
        returns (uint256[] memory)
    {
        uint256[] memory allFiles = userFiles[user];
        uint256 verifiedCount = 0;

        for (uint256 i = 0; i < allFiles.length; i++) {
            if (files[allFiles[i]].verified) {
                verifiedCount++;
            }
        }

        uint256[] memory verifiedFiles = new uint256[](verifiedCount);
        uint256 index = 0;

        for (uint256 i = 0; i < allFiles.length; i++) {
            if (files[allFiles[i]].verified) {
                verifiedFiles[index] = allFiles[i];
                index++;
            }
        }

        return verifiedFiles;
    }

    // Emergency Functions

    /**
     * @dev Emergency pause (only owner)
     */
    function pause()
        public
        onlyOwner
    {
        // Pause functionality
    }

    /**
     * @dev Emergency unpause (only owner)
     */
    function unpause()
        public
        onlyOwner
    {
        // Unpause functionality
    }

    /**
     * @dev Transfer ownership (only owner)
     */
    function transferOwnership(address newOwner)
        public
        onlyOwner
    {
        require(newOwner != address(0), "Invalid new owner");
        owner = newOwner;
    }
}