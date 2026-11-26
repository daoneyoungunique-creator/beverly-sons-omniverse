import test from "node:test";import assert from "node:assert/strict";
import {digitRoot,pageForNumber,bookRange,createBookDraft,createDailyColoringDraft} from "./daily-coloring-book-engine.mjs";
test("continuous numbering across books",()=>{assert.deepEqual(pageForNumber(34),{number:34,bookNumber:1,pageNumber:34});assert.deepEqual(pageForNumber(35),{number:35,bookNumber:2,pageNumber:1});assert.deepEqual(bookRange(100),{bookNumber:100,first:3367,last:3400});});
test("supreme mathematics key",()=>{assert.equal(digitRoot(114).root,6);assert.equal(digitRoot(114).word,"EQUALITY");assert.equal(digitRoot(147).root,3);});
test("34 pages and draft-only",()=>{const b=createBookDraft(2);assert.equal(b.pages.length,34);assert.equal(b.pages[0].number,35);assert.equal(b.pages[33].number,68);assert.ok(b.pages.every(p=>p.status==="DRAFT"&&!p.published&&!p.approved&&!p.artworkReady));});
test("no zero or negative numbers",()=>{assert.throws(()=>pageForNumber(0),RangeError);assert.throws(()=>digitRoot(-1),RangeError);});
