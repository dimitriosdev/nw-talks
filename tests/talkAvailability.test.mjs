import { test } from "node:test";
import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import { getTalkUnavailability } from "../src/lib/talkRetirements.ts";

test("talk 108 is unavailable only from January through September 2027", () => {
  for (const date of ["2026-12-31", "2027-10-01"]) {
    assert.equal(getTalkUnavailability(108, date), null);
  }
  for (const date of ["2027-01-01", "2027-09-30"]) {
    assert.ok(getTalkUnavailability(108, date));
  }
});

test("indefinite notices apply from their effective date", () => {
  assert.equal(getTalkUnavailability(135, "2026-12-31"), null);
  assert.ok(getTalkUnavailability(135, "2027-01-01"));
  assert.ok(getTalkUnavailability(135, "2035-01-01"));

  assert.equal(getTalkUnavailability(118, "2026-04-30"), null);
  assert.ok(getTalkUnavailability(118, "2026-05-01"));
  assert.ok(getTalkUnavailability(118, "2035-01-01"));

  const ids = [
    84, 85, 87, 92, 94, 97, 105, 106, 109, 117, 119, 120, 124, 126,
    139, 141, 144, 145, 148, 149, 151, 154, 155, 157, 158, 163, 164,
    165, 167, 168,
  ];
  for (const id of ids) {
    assert.equal(getTalkUnavailability(id, "2026-08-31"), null);
    assert.ok(getTalkUnavailability(id, "2026-09-01"), `talk ${id}`);
    assert.ok(getTalkUnavailability(id, "2035-01-01"), `talk ${id}`);
  }
  assert.equal(getTalkUnavailability(83, "2026-09-01"), null);
});

test("a later availability notice reinstates only its talks from its effective date", () => {
  const notices = [
    {
      id: "restored",
      announcementDate: "2027-01-01",
      effectiveDate: "2027-02-01",
      endDate: null,
      status: "available",
      talkIds: [118],
      summary: { el: "", en: "" },
      showTalkIds: false,
    },
    {
      id: "unavailable",
      announcementDate: "2026-02-01",
      effectiveDate: "2026-05-01",
      endDate: null,
      status: "unavailable",
      talkIds: [118, 119],
      summary: { el: "", en: "" },
      showTalkIds: false,
    },
  ];
  assert.ok(getTalkUnavailability(118, "2027-01-31", notices));
  assert.equal(getTalkUnavailability(118, "2027-02-01", notices), null);
  assert.ok(getTalkUnavailability(119, "2027-02-01", notices));
});

test("gallery freshness reflects availability on the reference date", async () => {
  const hooks = registerHooks({
    resolve(specifier, context, nextResolve) {
      if (specifier === "@/lib/talkRetirements") {
        return nextResolve(
          new URL("../src/lib/talkRetirements.ts", import.meta.url).href,
          context,
        );
      }
      return nextResolve(specifier, context);
    },
  });
  try {
    const { computeFreshness } = await import("../src/lib/freshness.ts");
    const talks = [108, 118, 84].map((id) => ({
      id, title: `Talk ${id}`, category: "", presentedViaZoom: false,
    }));
    const before = computeFreshness(talks, [], [], new Date(2026, 11, 31));
    const during = computeFreshness(talks, [], [], new Date(2027, 0, 1));
    const after = computeFreshness(talks, [], [], new Date(2027, 9, 1));
    assert.equal(before[0].isFresh, true);
    assert.ok(during[0].unavailability);
    assert.equal(during[0].isFresh, false);
    assert.equal(after[0].isFresh, true);
    assert.ok(during[1].unavailability);
    assert.ok(during[2].unavailability);
    assert.equal(during[1].isFresh, false);
    assert.equal(during[2].isFresh, false);
  } finally {
    hooks.deregister();
  }
});
