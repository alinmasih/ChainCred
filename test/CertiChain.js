const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("CertiChain", function () {
  let CertiChain;
  let certichain;
  let owner;
  let student;

  beforeEach(async function () {
    [owner, student] = await ethers.getSigners();
    CertiChain = await ethers.getContractFactory("CertiChain");
    certichain = await CertiChain.deploy();
  });

  it("Should set the correct name and symbol", async function () {
    expect(await certichain.name()).to.equal("CertiChain Certificate");
    expect(await certichain.symbol()).to.equal("CERT");
  });

  it("Should allow the owner to mint a certificate", async function () {
    const metadataURI = '{"name":"John Doe","course":"Computer Science"}';
    const tx = await certichain.mintCertificate(student.address, metadataURI);
    await tx.wait();

    expect(await certichain.balanceOf(student.address)).to.equal(1);
    expect(await certichain.tokenURI(0)).to.equal(metadataURI);
  });

  it("Should fail if a non-owner tries to mint", async function () {
    const metadataURI = '{"name":"John Doe","course":"Computer Science"}';
    await expect(
      certichain.connect(student).mintCertificate(student.address, metadataURI)
    ).to.be.revertedWithCustomError(certichain, "OwnableUnauthorizedAccount");
  });

  it("Should return the correct total supply", async function () {
    await certichain.mintCertificate(student.address, "uri1");
    await certichain.mintCertificate(student.address, "uri2");
    expect(await certichain.totalSupply()).to.equal(2);
  });
});
