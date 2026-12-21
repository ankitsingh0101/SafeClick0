# SafeClick Threat Model (Draft v0.2)

**Status:** Draft for review. Ratings are working estimates and must be validated with real examples and official sources (see "Validation plan").
**Author:** Ankit Kumar Singh
**Last updated:** Week 1, after first 3 field stories

---

## 1. Purpose and scope

This document answers three questions that guide what SafeClick teaches and detects:

1. **Who** is being attacked?
2. **How** are they attacked?
3. **What is the damage**, and what can SafeClick realistically do about it?

It has two parts:

- **Part A:** threats to our *users* (scams and fraud).
- **Part B:** threats to *SafeClick itself* (abuse of the platform).

**In scope (v1):** scams reaching users through SMS, calls, WhatsApp, email, social media, fake websites and UPI/QR payment flows.
**Out of scope (v1):** malware analysis, device forensics, corporate security, and recovering money (we point users to the official channels instead).

---

## 2. What we are protecting (assets)

| Asset | Why it matters |
|---|---|
| Money (bank balance, UPI, savings, pension) | The main target of nearly every attack |
| Credentials (OTP, PIN, password, card details) | Give attackers direct access to money and accounts |
| Identity data (Aadhaar, PAN, phone, KYC details) | Used for fraud, fake loans and account takeover |
| Trust and confidence | Victims often stop using digital services after being scammed |

---

## 3. Victim groups

| Group | Why they are vulnerable | Typical channel |
|---|---|---|
| Senior citizens | Less familiar with apps, trust authority figures, may live alone | Phone calls, SMS, WhatsApp |
| Small-scale merchants | Handle many UPI payments quickly, rely on screenshots and notifications | UPI/QR, payment apps, fake customer care |
| Digital-service users | Frequent online shoppers and bill payers, click quickly | Links, SMS, fake websites and apps |
| Local community | Mixed awareness levels, share messages in groups | WhatsApp groups, social media |

---

## 4. Part A: Threats to users (attack catalogue)

**Rating key:** Likelihood and Impact are rated Low / Medium / High. These are **initial estimates**, not statistics.

| ID | Attack | Main targets | How it works (simple) | Damage | Likelihood | Impact |
|---|---|---|---|---|---|---|
| A1 | **OTP / PIN request scam** | Seniors, all users | Caller or message pretends to be the bank and asks for the OTP or PIN "to fix a problem" | Direct money loss | High | High |
| A2 | **Fake KYC / account-blocked message** | Seniors, all users | SMS says the account will be blocked unless the user clicks a link or calls a number | Credential theft, money loss | High | High |
| A3 | **Phishing link (SMS / WhatsApp / email)** | All users | A link leads to a fake bank, delivery, tax or utility page that steals details | Credential and card theft | High | High |
| A4 | **Fake customer-care number** | All users, merchants | Victim searches for a helpline, finds a fake number online, and is asked to share details or install a remote-access app | Money loss, account takeover | High | High |
| A5 | **UPI "collect request" / refund trick** | Merchants, all users | Victim is told to approve a request or scan a QR to *receive* money, but it actually sends money | Money loss | High | Medium-High |
| A6 | **Fake payment screenshot** | Merchants | Customer shows a forged "payment successful" screen and takes goods | Direct loss to merchant | Medium-High | Medium |
| A7 | **Lottery / prize / gift scam** | Seniors, all users | Message says the user won a prize but must pay a "fee" first | Money loss | Medium | Medium |
| A8 | **Impersonation of officials ("digital arrest"-style calls)** | Seniors | Caller poses as police or an agency and pressures the victim to transfer money | Large money loss, fear | Medium | High |
| A9 | **Fake loan / investment / job offers** | Digital-service users, community | Promises of easy returns or jobs, then fees or fake apps | Money loss, data theft | Medium-High | Medium-High |
| A10 | **Remote-access app scam** | Seniors, all users | Victim is told to install a screen-sharing app to "get help" | Full device and account access | Medium | High |
| A11 | **Family / friend impersonation on WhatsApp** | Seniors, community | "I'm in trouble, send money" from a new or cloned number | Money loss | Medium | Medium-High |
| A12 | **UPI cash-swap / "unknown money" trap (mule-account risk)** | Merchants, young UPI users, seniors | A stranger says they do not use UPI and asks the merchant to accept a UPI payment from a *different person*, then hand over the same amount in cash (for example through an Aadhaar-enabled withdrawal). The payer is often a fraud victim, so the money is later linked to a fraud complaint. A variant: a stranger simply sends unknown money into the victim's account | The victim's account or digital banking can be put on hold or frozen, and the victim may lose access to their own money for a long time. Cash handed over is lost | Medium-High | High |
| A13 | **Unsolicited message flood / "what is this message?" confusion** | Seniors | A stream of unrelated SMS and emails the user cannot understand. Some are harmless spam, some are phishing, and the user cannot tell which | Anxiety, dependence on family, risk of clicking the one dangerous message | High | Medium |

> ⚠️ **Do not treat the likelihood column as fact.** Before publishing, check each row against a source such as RBI awareness material, CERT-In advisories or the National Cyber Crime Reporting Portal, and add the source link.

### Top priorities for v1

Based on the table and the first field stories, SafeClick v1 should focus first on **A1, A2, A3, A4, A5 and A12**: they are high likelihood, high damage, and can be explained in simple "if you see this, do this" steps. **A12 was added from real stories** and is easy to miss because the victim often does not realise they did anything wrong. **A13** shapes the design: seniors need help understanding a message, not only a Safe/Scam label.

---

## 5. Attacker model (who and why)

| Attacker type | Goal | Skill level |
|---|---|---|
| Opportunistic scammer | Quick money from many people | Low, uses scripts and templates |
| Organised fraud group | Large-scale, repeatable fraud | Medium-High, uses call centres and mule accounts |
| Impersonator of trusted brands | Credential theft | Medium |

We assume attackers **adapt**: they change wording, numbers and links often. SafeClick must therefore teach *patterns* (urgency, secrecy, requests for OTP or payment) and not only specific message texts.

---

## 6. Part B: Threats to SafeClick itself

Because SafeClick will accept input from the public, it can be abused too.

| ID | Threat | Example | Planned control |
|---|---|---|---|
| B1 | **Users paste sensitive data** | A user pastes an OTP or account number into the checker | Warn on screen, mask digits client-side, never log raw messages |
| B2 | **Fake community events** | A scammer posts a "free workshop" to collect phone numbers or payments | Admin approval, no payments in the app, "Report" button |
| B3 | **Malicious or wrong tips submitted** | A tip tells users it is safe to share an OTP | Human review against an official source before publishing |
| B4 | **Poisoned knowledge base** | Bad content gets into the RAG data and the assistant repeats it | Only reviewed, cited sources enter the knowledge base |
| B5 | **AI gives wrong advice (hallucination)** | The assistant invents a helpline number | Answer only from retrieved sources, show citations, fixed official numbers (1930) |
| B6 | **Prompt injection** | A pasted message tells the AI to ignore its rules | Treat pasted text strictly as data, restrict assistant actions |
| B7 | **Spam and abuse** | Bots flood forms and reports | Rate limiting, CAPTCHA, moderation queue |
| B8 | **Personal data exposure** | Organiser phone numbers become public | Share contact details only after approval, store the minimum |
| B9 | **False sense of safety** | A "Safe" result makes a user trust a real scam | Clear wording: results are estimates, always verify with the bank or official site |

---

## 7. Design principles that come from this model

1. **Never ask for or store OTPs, PINs or passwords.**
2. **Cite an official source for every piece of safety advice.**
3. **Give one clear next action**, not a long lecture.
4. **Use simple Hindi and English**, with large readable text.
5. **Show uncertainty honestly.** "Suspicious" is a valid answer. "Safe" must be worded carefully.
6. **Always show the emergency path:** call **1930** and report at **cybercrime.gov.in**.

---

## 8. Validation plan (to complete this week)

- [x] First **3 field stories** collected (relative, friend, local merchant). Added A12 and A13. Keep collecting toward **10 anonymised examples**.
- [ ] Interview **3-5 people** in total from the target groups (3 done): "What scam messages or calls have you received? What did you do?"
- [ ] Add an **official source link** for each attack A1-A11.
- [ ] Adjust likelihood and impact ratings based on what you learn.
- [ ] Mark any attack types missing from this list.

## 9. Open questions

- Which two or three attack types do local seniors and shopkeepers actually see most?
- Which channel matters most in our area: calls, SMS or WhatsApp?
- Is voice input needed for the first pilot?
- How common is the cash-for-UPI and Aadhaar-withdrawal trap (A12) among local merchants, and do they know account freezes can follow?
- What exactly should a merchant or user do first when an account is put on hold, and which official page should we cite for it?

---

*Next document: the scam knowledge base format (`data/scams.json`), built from the validated attacks above.*
