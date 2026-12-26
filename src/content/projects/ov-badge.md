---
name: OV Badge
part: 3
kind: Wrist alert device for dental offices
status: Working prototype, on hold
made: C++, ESP32-S3, M5Stack StopWatch
started: October 2026
images:
  - { src: /img/badge-help.webp, alt: "Badge screen reading: Op 3 needs help", round: true }
  - { src: /img/badge-summon.webp, alt: "Badge screen summoning the wearer to a room", round: true }
  - { src: /img/badge-recording.webp, alt: "Badge screen recording a spoken reply", round: true }
ask:
  - Why hardware, when the app already sends alerts?
  - What broke the first time you ran it on the real watch?
---

When a hygienist is working in someone's mouth, their gloves are contaminated and they can't exactly get up to go check a screen. The badge lets them get messages and answer them right from their wrist.

The first real problem on the watch was the touchscreen. Taps weren't landing where you touched. The graphics library was doubling the coordinates, so anything toward the right or bottom of the screen was off. Then the touch chip turned out to report no position once you lift your finger, so every tap on Clock out counted as a miss. I fixed it by reading the touch chip directly and remembering where your finger last was.

I showed it to the office, and they liked it and were pretty impressed. They also told me it would need single-use covers that are quick to switch, for OSHA.

It's on hold for now. It isn't OperatoryView's main offering, and it's a lot of work and money before we've launched or made any revenue. I plan to come back to it.
