import {expect, test} from "vitest";
import {sum} from "../src/sum";


test("1 + 3 = 4", ()=>{

  expect(sum(1, 3)).toBe(4);
})

