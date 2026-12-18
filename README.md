<picture>
  <source media="(max-width: 680px) and (prefers-reduced-motion: reduce)" srcset="assets/portrait-small-still.svg">
  <source media="(prefers-reduced-motion: reduce)" srcset="assets/portrait-still.svg">
  <source media="(max-width: 680px)" srcset="assets/portrait-small.svg">
  <img src="assets/portrait.svg" width="100%" alt="Gedeon Matabaro · Software engineer and systems architect · DevOps and product design · Kinshasa, DR Congo">
</picture>

I'm **Gedeon Mugisho Matabaro**. I grew up in DR Congo and studied computer science in India. Today I work from Kinshasa. I'm CTO at [GlobiGuard](https://globiguard.com) and I'm building [Elite Tech](https://elitetech.africa).

I want to build a software company in Congo whose tools other engineers reach for when the stakes are high. Here's the kind of problem I like to work through.

## The server saved it. The reply never arrived.

A field worker taps **Submit** just as the network drops. The phone still has the form. The server may already have it too. **What should the button say?**

<picture>
  <source media="(max-width: 680px) and (prefers-reduced-motion: reduce)" srcset="assets/exchange-small-still.svg">
  <source media="(prefers-reduced-motion: reduce)" srcset="assets/exchange-still.svg">
  <source media="(max-width: 680px)" srcset="assets/exchange-small.svg">
  <img src="assets/exchange.svg" width="100%" alt="The phone saves a request locally. The server accepts it, but the receipt is lost. The phone retries with the same identifier and receives the original receipt. Only one record is created.">
</picture>

I'd show **Saved on this device**. The person can move on. The software still has work to do.

<details>
<summary><b>How I'd design the retry</b> &nbsp; / &nbsp; State, concurrency and recovery</summary>

1. **On the device**, persist the form and its operation ID together before showing the local confirmation. A restart should pick up the same pending submission.
2. **On the server**, scope the ID to the organisation and operation. Enforce uniqueness in the database. Commit the record and its receipt in one transaction. If the same ID arrives with different content, flag the conflict.
3. **In the interface**, show *Confirmed* only after the receipt comes back. Give anyone waiting on a failed sync a way to see why and what to do next.

My first test would cut the connection immediately after commit. Then I'd restart the app and send two retries at once. I want one record, the same receipt and an empty local queue.

</details>

<details>
<summary><b>What I'd look for after deploying</b> &nbsp; / &nbsp; DevOps and observability</summary>

A green API dashboard can hide a week's worth of forms sitting on phones. I'd track the age of the oldest pending submission on each device and report it on reconnect, alongside the time of the last successful sync.

A device that hasn't checked in is an unknown. I'd show it separately from a device reporting zero pending forms. That distinction changes who gets a call in the morning.

</details>

## Three ways to see my work

**[FieldFlow](https://github.com/guidegdm/fieldflow)　↗　Systems architecture**<br>
Field operations with unreliable connectivity. Start with the [live demo](https://fieldflow-tau.vercel.app) and look at what a person can still do after the network disappears.

**[GDMCode](https://github.com/guidegdm/gdmcode)　↗　AI engineering**<br>
A local coding tutor and terminal agent. The design decision I care about most is who gets to write a file. The model can propose a change. The harness checks permissions and controls the write.

**[Interactive explainer](https://github.com/guidegdm/demo-globiguard)　↗　Product design**<br>
An experiment in teaching a technical idea through motion. [Follow the sequence](https://demo-globiguard.vercel.app) and watch how the interface directs attention from one decision to the next.

<details>
<summary><b>Tools I work with</b></summary>

- **Software** · TypeScript, Python, Go, Rust, SQL, Dart
- **Interfaces** · React, Next.js, Flutter
- **Services and data** · Node.js, NestJS, gRPC, PostgreSQL, Redis
- **Operations** · Docker, Kubernetes, CI/CD, observability

</details>

## A lesson from Odisha

In Odisha, I wanted international students from different universities to meet. The campuses couldn't host an inter-university event, so I set up an independent student association. Once we could run the event ourselves, my university offered to host it.

I still ask the question that unlocked that one. **Which part of the problem did we assume was fixed?**

---

**What are you building, and where does it break?**<br>
[LinkedIn](https://www.linkedin.com/in/guidegdm)　/　[X](https://x.com/guidegdm)　/　[Instagram](https://www.instagram.com/guidegdm)
