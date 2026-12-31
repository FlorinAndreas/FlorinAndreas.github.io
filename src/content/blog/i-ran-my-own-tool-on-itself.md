---
title: "I Ran My Own Tool on Itself. It Broke Four Times."
date: 2026-12-31
description: "What happened when I made pr-proof check its own pull requests before telling anyone about it."
---

pr-proof checks pull requests and posts the results as proof on the PR. Before I told anyone about it, I made it check its own pull requests. It was the most useful test I ran.

When I asked my coding agent to wire pr-proof up to the live API, it found four bugs I hadn't seen:
- The action crashed on load.
- CI on main was red, so anyone visiting the repo saw a failing build.
- It ran on an old Node version.
- Some tests only passed on my machine and failed on a fresh checkout.

None of them showed up in my normal setup. Each one showed up as soon as the tool had to work for real, in a real repo, on a real pull request.

Then the dashboard went live showing sample data. The code was fine. One environment variable wasn't set at build time, so the build quietly fell back to demo mode.

Then AWS emailed me: Node.js 22 support was ending for Lambda. That meant a small upgrade to Node 24 and a redeploy, the kind of maintenance you only notice once something is actually running.

What I'd take from it:
- Use your own tool before anyone else does. Your normal setup hides more than you think.
- Check from a fresh checkout. "Works on my machine" is a real bug.
- Check the deployed thing, not the build. My build was green while the dashboard was wrong.
- Shipping isn't the end. Small maintenance never stops.

[pr-proof on GitHub](https://github.com/FlorinAndreas/pr-proof) · [the live dashboard](https://d29ibptkkefn8c.cloudfront.net)
