---
title: "From Frontend to Full-Stack: What Actually Changed"
date: 2026-12-11
description: "What transferred, what was new, and what stopped scaring me after eight years of frontend work."
---

For most of my career I was a frontend engineer, and happy about it. I joined Flipdish as an intern in 2018 and left in April 2025 as a Senior Front End Developer leading the Portal team. My days were React, TypeScript, Redux, React Query, Material UI, and a lot of testing with Jest, React Testing Library, WebdriverIO and Playwright. Later came microfrontends.

In April 2025 I joined Hertz Digital to work on the Fleet Maintenance Portal. My role there has grown from frontend into full-stack.

## Why I moved

Two things happened at once. AI tools lowered the barrier between frontend and backend. I could read an unfamiliar Node.js service, ask good questions about it and get moving much faster than a few years ago.

And at work, the frontend was often ready before the backend. Instead of waiting, I started owning features end to end: the API, the data and the UI. Each one I shipped built a bit more confidence for the next.

To push it further outside work, I built pr-proof. It's a GitHub Action with a Node.js API on AWS Lambda, DynamoDB and a React dashboard, all deployed with AWS CDK.

## What transferred

More than I expected. TypeScript is the same on both sides, so types became the contract between the API and the UI. In pr-proof, one shared package of types and validation is used by the action, the API and the dashboard. If the shape changes, the compiler tells all three.

Testing habits transferred too. Years of testing UI behaviour rather than implementation made it natural to test an API the same way: send a request, check what comes back.

## What was genuinely new

Infrastructure. On the frontend, deploying mostly meant a pipeline someone else owned. Now I write the infrastructure myself as code, and one wrong line can take an API down.

Cost is part of the design. In the browser, extra work costs the user a few milliseconds. On AWS it shows up on the bill every month. With pr-proof I chose pay-per-use services and kept the API key in a CloudFormation parameter instead of a paid secrets service, because at zero traffic nothing else was worth paying for.

Security became my job too: in pr-proof the checks run on `pull_request`, not `pull_request_target`, with read-only permissions, so code from a fork never sees the API key, and the key is hidden from logs and checked in constant time on the API.

## What surprised me

I used to be afraid of database migrations. They can fail halfway, and then you're reverting under pressure. What changed was checking first. Before running a migration, I verify my assumptions against read-only production data. That way I know exactly which rows it will touch and where it could break. Being precise turned fear into confidence.

Production debugging surprised me in the same way. It used to feel like someone else's job. Now it's a process: start from what the user did in Amplitude, follow the error through Dynatrace and AWS logs, and narrow it down to the service that broke. Then I automated it. I built an investigation skill in Cursor that spins up the Kiro CLI on its own, wired into AWS for S3, canaries and logs, plus Dynatrace and Amplitude, so it traces a production issue end to end before I even open a dashboard.

It also surprised me how much of full-stack is configuration, not code. This week my pr-proof dashboard went out in demo mode because one environment variable wasn't set at build time. The code was fine. The setup wasn't.

## What I'd tell my frontend self

Learn one cloud provider properly, not five. For me that's AWS.

Build something small end to end, on your own account, with your own bill. You learn more from one surprise on an invoice than from a course.

Read the backend code you call, even when nobody asks you to. Most of the move is just curiosity about the other side of the request.

Keep testing like a frontend engineer: from the outside, the way a user would.

Leadership helps too. The leadership and management certificate I did with UCD Professional Academy in 2023 turned out to matter. Owning a feature end to end is partly a people job: you're the one explaining the trade-offs to everyone else.

---

The biggest change wasn't learning Node.js or AWS. It was being comfortable owning the whole thing, including when it breaks.
