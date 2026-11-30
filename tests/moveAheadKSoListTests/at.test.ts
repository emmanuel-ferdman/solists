import { strict as assert } from "node:assert";
import { MoveAheadKSoList } from "../../src/MoveAheadKSoList";

function testAt() {
  describe('MoveAheadKSoList: Test the "at" method', () => {
    it('should check "at" of indices [2] in list [0,1,2,3,4,5]', () => {
      const array = [0, 1, 2, 3, 4, 5];
      const inputs = [{ expectedArray: [0, 2, 1, 3, 4, 5], expectedValue: 2, index: 2 }];
      const ds = new MoveAheadKSoList(array);
      assert.equal(ds.length, array.length);
      assert(ds.isEqual(array));
      inputs.forEach((input) => {
        assert.equal(ds.at(input.index), input.expectedValue);
        assert(ds.isEqual(input.expectedArray));
      });
    });

    it('should check "at" of indices [4,4,4] in list [0,1,2,3,4,5]', () => {
      const array = [0, 1, 2, 3, 4, 5];
      const inputs = [
        { expectedArray: [0, 1, 2, 4, 3, 5], expectedValue: 4, index: 4 },
        { expectedArray: [0, 1, 2, 3, 4, 5], expectedValue: 3, index: 4 },
        { expectedArray: [0, 1, 2, 4, 3, 5], expectedValue: 4, index: 4 },
      ];
      const ds = new MoveAheadKSoList(array);
      assert.equal(ds.length, array.length);
      assert(ds.isEqual(array));
      inputs.forEach((input) => {
        assert.equal(ds.at(input.index), input.expectedValue);
        assert(ds.isEqual(input.expectedArray));
      });
    });

    it('should check "at" of indices [0,0,0,4,1,1,1] in list [0,1,2,3,4,5]', () => {
      const array = [0, 1, 2, 3, 4, 5];
      const inputs = [
        { expectedArray: [0, 1, 2, 3, 4, 5], expectedValue: 0, index: 0 },
        { expectedArray: [0, 1, 2, 3, 4, 5], expectedValue: 0, index: 0 },
        { expectedArray: [0, 1, 2, 3, 4, 5], expectedValue: 0, index: 0 },
        { expectedArray: [0, 1, 2, 4, 3, 5], expectedValue: 4, index: 4 },
        { expectedArray: [1, 0, 2, 4, 3, 5], expectedValue: 1, index: 1 },
        { expectedArray: [0, 1, 2, 4, 3, 5], expectedValue: 0, index: 1 },
        { expectedArray: [1, 0, 2, 4, 3, 5], expectedValue: 1, index: 1 },
      ];
      const ds = new MoveAheadKSoList(array);
      assert.equal(ds.length, array.length);
      assert(ds.isEqual(array));
      inputs.forEach((input) => {
        assert.equal(ds.at(input.index), input.expectedValue);
        assert(ds.isEqual(input.expectedArray));
      });
    });

    it('should check "at" of indices [-1] in list [0,1,2,3,4,5]', () => {
      const array = [0, 1, 2, 3, 4, 5];
      const inputs = [{ expectedArray: [0, 1, 2, 3, 5, 4], expectedValue: 5, index: -1 }];
      const ds = new MoveAheadKSoList(array);
      assert.equal(ds.length, array.length);
      assert(ds.isEqual(array));
      inputs.forEach((input) => {
        assert.equal(ds.at(input.index), input.expectedValue);
        assert(ds.isEqual(input.expectedArray));
      });
    });

    it('should check "at" of indices [-1,-2,-3,3,2,1] in list [0,1,2,3,4,5]', () => {
      const array = [0, 1, 2, 3, 4, 5];
      const inputs = [
        { expectedArray: [0, 1, 2, 3, 5, 4], expectedValue: 5, index: -1 },
        { expectedArray: [0, 1, 2, 5, 3, 4], expectedValue: 5, index: -2 },
        { expectedArray: [0, 1, 5, 2, 3, 4], expectedValue: 5, index: -3 },
        { expectedArray: [0, 1, 2, 5, 3, 4], expectedValue: 2, index: 3 },
        { expectedArray: [0, 2, 1, 5, 3, 4], expectedValue: 2, index: 2 },
        { expectedArray: [2, 0, 1, 5, 3, 4], expectedValue: 2, index: 1 },
      ];
      const ds = new MoveAheadKSoList(array);
      assert.equal(ds.length, array.length);
      assert(ds.isEqual(array));
      inputs.forEach((input) => {
        assert.equal(ds.at(input.index), input.expectedValue);
        assert(ds.isEqual(input.expectedArray));
      });
    });

    it('should check "at" of indices [2.5] in list [0,1,2,3,4,5]', () => {
      const array = [0, 1, 2, 3, 4, 5];
      const inputs = [{ expectedArray: [0, 2, 1, 3, 4, 5], expectedValue: 2, index: 2.5 }];
      const ds = new MoveAheadKSoList(array);
      assert.equal(ds.length, array.length);
      assert(ds.isEqual(array));
      inputs.forEach((input) => {
        assert.equal(ds.at(input.index), input.expectedValue);
        assert(ds.isEqual(input.expectedArray));
      });
    });

    it('should check "at" of indices [-6] in list [0,1,2,3,4,5]', () => {
      const array = [0, 1, 2, 3, 4, 5];
      const inputs = [{ expectedArray: [0, 1, 2, 3, 4, 5], expectedValue: 0, index: -6 }];
      const ds = new MoveAheadKSoList(array);
      assert.equal(ds.length, array.length);
      assert(ds.isEqual(array));
      inputs.forEach((input) => {
        assert.equal(ds.at(input.index), input.expectedValue);
        assert(ds.isEqual(input.expectedArray));
      });
    });

    it('should check "at" of indices [-1] in list [42]', () => {
      const array = [42];
      const inputs = [{ expectedArray: [42], expectedValue: 42, index: -1 }];
      const ds = new MoveAheadKSoList(array);
      assert.equal(ds.length, array.length);
      assert(ds.isEqual(array));
      inputs.forEach((input) => {
        assert.equal(ds.at(input.index), input.expectedValue);
        assert(ds.isEqual(input.expectedArray));
      });
    });

    it('should check "at" of indices [-10,10,Infinity] in list [0,1,2,3,4,5]', () => {
      const array = [0, 1, 2, 3, 4, 5];
      const inputs = [
        { expectedArray: [0, 1, 2, 3, 4, 5], expectedValue: undefined, index: -10 },
        { expectedArray: [0, 1, 2, 3, 4, 5], expectedValue: undefined, index: 10 },
        { expectedArray: [0, 1, 2, 3, 4, 5], expectedValue: undefined, index: Infinity },
      ];
      const ds = new MoveAheadKSoList(array);
      assert.equal(ds.length, array.length);
      assert(ds.isEqual(array));
      inputs.forEach((input) => {
        assert.equal(ds.at(input.index), input.expectedValue);
        assert(ds.isEqual(input.expectedArray));
      });
    });

    it('should check "at" of indices [null,undefined,NaN,-0,{},1,1,1,1,1,1] in list [0,1,2,3,4,5]', () => {
      const array = [0, 1, 2, 3, 4, 5];
      const inputs = [
        { expectedArray: [0, 1, 2, 3, 4, 5], expectedValue: 0, index: null },
        { expectedArray: [0, 1, 2, 3, 4, 5], expectedValue: 0, index: undefined },
        { expectedArray: [0, 1, 2, 3, 4, 5], expectedValue: 0, index: NaN },
        { expectedArray: [0, 1, 2, 3, 4, 5], expectedValue: 0, index: -0 },
        { expectedArray: [0, 1, 2, 3, 4, 5], expectedValue: 0, index: {} },
        { expectedArray: [1, 0, 2, 3, 4, 5], expectedValue: 1, index: 1 },
        { expectedArray: [0, 1, 2, 3, 4, 5], expectedValue: 0, index: 1 },
        { expectedArray: [1, 0, 2, 3, 4, 5], expectedValue: 1, index: 1 },
        { expectedArray: [0, 1, 2, 3, 4, 5], expectedValue: 0, index: 1 },
        { expectedArray: [1, 0, 2, 3, 4, 5], expectedValue: 1, index: 1 },
        { expectedArray: [0, 1, 2, 3, 4, 5], expectedValue: 0, index: 1 },
      ];
      const ds = new MoveAheadKSoList(array);
      assert.equal(ds.length, array.length);
      assert(ds.isEqual(array));
      inputs.forEach((input) => {
        assert.equal(ds.at(input.index), input.expectedValue);
        assert(ds.isEqual(input.expectedArray));
      });
    });

    it('should check "at" with k=2 moves element 2 positions ahead', () => {
      const array = [0, 1, 2, 3, 4, 5];
      const ds = new MoveAheadKSoList(array, { k: 2 });
      assert.equal(ds.at(4), 4);
      assert(ds.isEqual([0, 1, 4, 2, 3, 5]));
      assert.equal(ds.at(4), 3);
      assert(ds.isEqual([0, 1, 3, 4, 2, 5]));
    });

    it('should check "at" with k=3 moves element 3 positions ahead', () => {
      const array = [0, 1, 2, 3, 4, 5];
      const ds = new MoveAheadKSoList(array, { k: 3 });
      assert.equal(ds.at(5), 5);
      assert(ds.isEqual([0, 1, 5, 2, 3, 4]));
    });
  });
}

export { testAt };
