# Case study: from an app to a business test

The technical part works. Whether customers will pay is still unknown. So I stopped adding features and prepared a business test.

## What I did

1. **Read public tour programmes.** I noted towns, nights, named hotels, group sizes and dates, each with its source.
2. **Looked for useful patterns.** Some tours name the same small hotel on the same night. Each case is a reason to offer another house, but it proves neither demand nor a free room.
3. **Built the app.** It compares, explains, prepares texts and tracks results.
4. **Changed direction.** Early versions gave too much space to commissions and reservations. I moved the focus to one question: is this a problem that a house will pay to solve?

## A mistake worth sharing

Two script files used the same function name, and one page stopped working. The unit tests missed it, but the browser check found it. I fixed the name and added a test that looks for this error in every script.

## How the business test works

- First calls are planned from 4 January 2027. A 30-day pilot starts only after a written agreement.
- Each talk starts from one problem anyone can check on the house’s website. The owner says what solving it is worth before any price is discussed.
- No written message goes to a guesthouse before it agrees by phone.
- Fixed dates decide whether to change the message, change the target or stop.
- Polite interest does not count. A signed document, a written reply or a booking record does.
- Each agency is contacted under the rules of its country.
- A person makes every call and sends every message.
- The budget is zero: no paid tools or advertising.

## Results on 29 December 2026

| Result | Value |
|---|---|
| Working prototype | Yes |
| Houses contacted | 0 |
| Paying customers | 0 |
| Bookings | 0 |
| Money spent | 0 MAD |

Later results will be added here only with a proof, including if the answer is "stop".

## My role

I chose the goals, set the rules and approved each stage. Claude Code wrote the code and helped with research and drafts.
