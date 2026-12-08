#!/usr/bin/env python3
"""Computes absolute timeline (seconds) from real narration durations + fixed silent
visual windows (digit viewing / recall thinking time), writes timing_en.js for scene_en.js."""
import json, os
D = os.path.dirname(os.path.abspath(__file__))
V = json.load(open(f"{D}/vo_durations.json"))

GAP = 0.15          # small buffer after a line before the next beat
T = {}


def place(key, start, dur):
    T[key] = {"t": round(start, 3), "d": round(dur, 3)}
    return start + dur


t = 0.3  # fade-in
t_hook = t + 0.2
t = place("hook", t_hook, V["hook"]) + 0.6          # hold title briefly after voice ends
t += 0.2  # wipe

# ROUND 1 (4 digits)
t_badge1 = t
t_r1_intro = t + 0.2
t = place("r1_intro", t_r1_intro, V["r1_intro"]) + 0.15
t_cd1 = t
t = t + 1.05
t_digits1 = t
t_digits1_end = t + 2.6
t = t_digits1_end + 0.1
t_r1_recall = t
t = place("r1_recall", t_r1_recall, V["r1_recall"])
t_ring1_end = t + 2.1           # extra silent thinking time beyond the voice line
t = t_ring1_end + 0.1
t_r1_reveal = t
t = place("r1_reveal", t_r1_reveal, V["r1_reveal"]) + 1.0
t_round1_end = t

t += 0.2
# ROUND 2 (6 digits)
t_badge2 = t
t_r2_intro = t + 0.2
t = place("r2_intro", t_r2_intro, V["r2_intro"]) + 0.15
t_cd2 = t
t = t + 1.05
t_digits2 = t
t_digits2_end = t + 3.4
t = t_digits2_end + 0.1
t_r2_recall = t
t = place("r2_recall", t_r2_recall, V["r2_recall"])
t_ring2_end = t + 2.8
t = t_ring2_end + 0.1
t_r2_reveal = t
t = place("r2_reveal", t_r2_reveal, V["r2_reveal"]) + 1.0
t_round2_end = t

t += 0.2
# ROUND 3 (9 digits)
t_badge3 = t
t_r3_intro = t + 0.2
t = place("r3_intro", t_r3_intro, V["r3_intro"]) + 0.15
t_cd3 = t
t = t + 1.05
t_digits3 = t
t_digits3_end = t + 5.0
t = t_digits3_end + 0.1
t_r3_recall = t
t = place("r3_recall", t_r3_recall, V["r3_recall"])
t_ring3_end = t + 3.4
t = t_ring3_end + 0.1
t_r3_reveal = t
t = place("r3_reveal", t_r3_reveal, V["r3_reveal"]) + 1.1
t_round3_end = t

t += 0.25
# FINAL
t_fact = t
t = place("fact", t_fact, V["fact"]) + 0.6
t_cta = t
t = place("cta", t_cta, V["cta"]) + 0.5
t_tease = t
t = place("tease", t_tease, V["tease"]) + 0.5
t_logo = t
t_total = t_logo + 2.6

MARKS = dict(
    t_hook=t_hook, t_badge1=t_badge1, t_r1_intro=t_r1_intro, t_cd1=t_cd1, t_digits1=t_digits1, t_digits1_end=t_digits1_end,
    t_r1_recall=t_r1_recall, t_ring1_end=t_ring1_end, t_r1_reveal=t_r1_reveal, t_round1_end=t_round1_end,
    t_badge2=t_badge2, t_r2_intro=t_r2_intro, t_cd2=t_cd2, t_digits2=t_digits2, t_digits2_end=t_digits2_end,
    t_r2_recall=t_r2_recall, t_ring2_end=t_ring2_end, t_r2_reveal=t_r2_reveal, t_round2_end=t_round2_end,
    t_badge3=t_badge3, t_r3_intro=t_r3_intro, t_cd3=t_cd3, t_digits3=t_digits3, t_digits3_end=t_digits3_end,
    t_r3_recall=t_r3_recall, t_ring3_end=t_ring3_end, t_r3_reveal=t_r3_reveal, t_round3_end=t_round3_end,
    t_fact=t_fact, t_cta=t_cta, t_tease=t_tease, t_logo=t_logo, t_total=t_total,
)

out = {"lines": T, "marks": MARKS, "total": round(t_total, 3)}
json.dump(out, open(f"{D}/timing_en.json", "w"), indent=1)
open(f"{D}/timing_en.js", "w").write("window.TIMING_EN = " + json.dumps(out) + ";\n")
print("total", round(t_total, 1), "s")
for k, v in MARKS.items():
    print(f"  {k:16s} {v:.2f}")
