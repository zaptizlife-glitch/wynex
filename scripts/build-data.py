"""Builds src/data/*.json from the Wynex catalogue export, adding launch fees.
Usage: python3 scripts/build-data.py path/to/wynex-catalogue.json"""
import json, math, sys, os
src = sys.argv[1]
out = os.path.join(os.path.dirname(__file__), "..", "src", "data")
d = json.load(open(src))
TIER = {**{c: "tech" for c in "AIP DAT SWE CYB AIE CLD".split()},
        **{c: "communication" for c in "ENG EDU".split()},
        **{c: "school" for c in "SCH SCF".split()}, "PAR": "parents"}
FEES = {"tech": (3999, 6499, 9999, 11999), "professional": (3499, 5499, 8499, 9999),
        "communication": (2999, 4499, 6999, 7999)}
def fee(c, tier):
    if tier == "school": return 1999
    if tier == "parents": return 1499
    b, i, a, cap = FEES[tier]
    if c["isCapstone"]: return cap
    return {"Beginner": b, "Intermediate": i, "Advanced": a}[c["level"]]
early = lambda f: int(math.ceil(f * 0.8 / 100) * 100 - 1)
courses = []
for c in d["courses"]:
    t = TIER.get(c["sectorCode"], "professional")
    f = fee(c, t)
    c = {k: v for k, v in c.items() if v is not None}
    c.update(fee=f, earlyBirdFee=early(f))
    courses.append(c)
sectors = []
for s in d["sectors"]:
    cs = [c for c in courses if c["sectorCode"] == s["code"]]
    lst = sum(c["fee"] for c in cs)
    s = {k: v for k, v in s.items() if v is not None}
    s.update(tier=TIER.get(s["code"], "professional"), pathDays=sum(c["durationDays"] for c in cs),
             pathHours=sum(c["learningHours"] for c in cs), pathListFee=lst,
             pathFee=int(round(lst * 0.75 / 1000) * 1000 - 1), fromFee=min(c["fee"] for c in cs))
    sectors.append(s)
json.dump(sectors, open(os.path.join(out, "sectors.json"), "w"), ensure_ascii=False, indent=1)
json.dump(courses, open(os.path.join(out, "courses.json"), "w"), ensure_ascii=False, separators=(",", ":"))
json.dump(d["assessmentPolicy"], open(os.path.join(out, "policy.json"), "w"), ensure_ascii=False, indent=1)
print(len(sectors), "sectors,", len(courses), "courses")
