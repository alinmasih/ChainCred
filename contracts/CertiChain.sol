// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract CertiChain is ERC721URIStorage, Ownable {
    uint256 private _nextTokenId;

    event CertificateMinted(uint256 indexed tokenId, address indexed student, string metadataURI);

    constructor() ERC721("CertiChain Certificate", "CERT") Ownable(msg.sender) {}

    /**
     * @dev Mints a new certificate NFT.
     * @param student The address of the student receiving the certificate.
     * @param metadataURI The IPFS URI or metadata link for the certificate.
     */
    function mintCertificate(address student, string memory metadataURI) public onlyOwner returns (uint256) {
        uint256 tokenId = _nextTokenId++;
        _safeMint(student, tokenId);
        _setTokenURI(tokenId, metadataURI);

        emit CertificateMinted(tokenId, student, metadataURI);
        return tokenId;
    }

    /**
     * @dev Returns the total number of certificates minted.
     */
    function totalSupply() public view returns (uint256) {
        return _nextTokenId;
    }
}
