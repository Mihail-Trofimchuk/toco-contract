import { expect } from "chai";
import { network } from "hardhat";

const { ethers } = await network.connect();

describe("TocoToken", function () {
  async function deployTocoTokenFixture() {
    const [owner, minter, recipient, other] = await ethers.getSigners();

    const TocoToken = await ethers.getContractFactory("TocoToken");
    const tocoToken = await TocoToken.deploy();

    return { tocoToken, owner, minter, recipient, other };
  }

  describe("Deployment", function () {
    it("Should set the right name and symbol", async function () {
      const { tocoToken } = await deployTocoTokenFixture();

      expect(await tocoToken.name()).to.equal("Toco");
      expect(await tocoToken.symbol()).to.equal("TOCO");
    });
  });
});
