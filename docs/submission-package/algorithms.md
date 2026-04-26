# Algorithm Pseudocode Blocks

## Algorithm 1: Weekly Attention Capital Update

```text
Input: previous capital, weekly investments, leakage
current capital = previous capital + investments - leakage
ROI = investments / max(1, leakage)
debt = max(0, leakage - investments)
Return current capital, ROI, debt
```

## Algorithm 2: Digital Wellness Index Computation

```text
Input: attention stability, recovery capacity, habit strength, sleep hygiene, dopamine balance
weighted sum = 0.24 * attention stability
             + 0.20 * recovery capacity
             + 0.20 * habit strength
             + 0.18 * sleep hygiene
             + 0.18 * dopamine balance
DWI = clamp(round(weighted sum))
Return DWI and component breakdown
```

## Algorithm 3: Switching Penalty Burden Index

```text
Input: interruptions, refocus cost, cognitive load
SPBI = clamp(round(interruptions * 2.1 + refocus cost * 14 + cognitive load * 7))
If SPBI >= 75: burden label = severe
Else if SPBI >= 45: burden label = elevated
Else burden label = manageable
Return SPBI and burden label
```

## Algorithm 4: Predictive Attention Decay

```text
Input: current attention, doomscroll hours, burnout signals, escalation signals, recovery minutes
projected attention = clamp(round(current attention - 2.2 * doomscroll hours - 0.6 * burnout signals + 0.4 * recovery minutes))
burnout risk = clamp(round(1.2 * burnout signals + 2.4 * doomscroll hours))
escalation risk = clamp(round(1.3 * escalation signals + 1.8 * doomscroll hours))
Return projected attention, burnout risk, escalation risk
```

## Algorithm 5: Neuroplastic Habit Rewiring Update

```text
Input: repetition, reinforcement strength, relapse probability
rewiring velocity = clamp(round(0.35 * repetition + 0.55 * reinforcement strength - 65 * relapse probability))
If rewiring velocity >= 70: status = strong rewiring momentum
Else if rewiring velocity >= 45: status = emerging rewiring momentum
Else status = fragile rewiring trajectory
Return rewiring velocity and status
```
