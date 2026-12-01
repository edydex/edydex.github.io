---
title: Why Bibles differ, and what we build on
description: 'Where the "extra" verses come from, why Psalms are numbered differently, what the ancient sources are, and which texts a free Bible app can use.'
kicker: Heritage Study Bible notes
date: 2026-12-01
topics: [Bible, Heritage]
---
{#-
  How to edit this post (this note is not published)
  - Write plain Markdown. Each table row is one line, with cells split by |.
  - Licence labels: <span class="lic pd">…</span> public domain,
    <span class="lic open">…</span> open licence, <span class="lic nc">…</span> non-commercial.
  - <span class="unconf">not confirmed</span> marks a fact that still needs a primary source.
    Remove a mark only once a primary source confirms it.
  - Hebrew goes in <span class="he">…</span>, Greek in <span class="gr">…</span>.
  - Dates use BC and AD.
  - Run "npm run check" before publishing: it guards these rules.
-#}

<p class="note">December 2026. Heritage is free, open source and non-commercial.</p>

## Quick answers

### Why are Psalms numbered differently?

The Greek Septuagint numbering is different from the Hebrew numbering. The psalms were already separate, counted poems in the 1st century AD: Acts 13:33 quotes "the second psalm", and the Septuagint calls Psalm 151 "outside the number". The Latin Vulgate, Church Slavonic and Russian Synodal Bibles follow the Greek, while English Protestant Bibles follow the Hebrew numbers.

The Greek Septuagint joins Psalms 9–10 and 114–115 and splits 116 and 147, so most psalms are one number lower.

Verse numbers differ too. Hebrew Bibles count a psalm's title as verse 1, sometimes verses 1–2. English Bibles leave the title unnumbered, so verses shift: English Psalm 51:1 is Hebrew 51:3.

Chapter and verse numbers came much later, in both Testaments. Today's chapters go back to Stephen Langton, around AD 1200; in the Psalms, each psalm counts as a chapter. Jewish scribes had long divided the Hebrew text into verses but did not number them. Numbering the Old Testament verses, Psalms included, is usually credited to Rabbi Isaac Nathan's Hebrew concordance of around AD 1440. Robert Estienne numbered the New Testament verses in 1551, and his 1555 Latin Bible was the first to print verse numbers within the text.

### Where do the "extra" New Testament verses in the KJV and Synodal come from?

They translate the **Textus Receptus**, Greek editions printed from 1516 on from a few late manuscripts. Modern critical editions weigh much older manuscripts and leave out, or bracket, about 16 verses found only in the later ones: Matthew 17:21, 18:11, 23:14; Mark 7:16, 9:44, 9:46, 11:26, 15:28; Luke 17:36, 23:17; John 5:4; Acts 8:37, 15:34, 24:7, 28:29; Romans 16:24. They also drop the "heavenly witnesses" wording in 1 John 5:7–8. Mark 16:9–20 and John 7:53–8:11 stay in most modern Bibles, marked as missing from the oldest manuscripts.

### And in the Old Testament?

Here it is mostly the other way round. The KJV and Synodal Old Testaments translate the **Masoretic** Hebrew text, as most Bibles do. Modern translations sometimes add a line the KJV lacks, taken from a Dead Sea Scroll or the Septuagint: the "nun" line in Psalm 145:13, longer wording in Deuteronomy 32:43, a whole paragraph in 1 Samuel 10:27 (NRSVUE). The Synodal Bible also adds Septuagint and Church Slavonic wording in square brackets, and includes the books it calls non-canonical, such as Tobit and Judith.

There is no merged "critical" Hebrew text. Scholarly editions such as BHS print one manuscript, the Leningrad Codex, with notes on the other witnesses, and translators decide case by case. The Westminster Leningrad Codex (WLC) is a digital edition of that manuscript.

### How much do these differences matter?

Mostly very little. Most differences are spelling, word order, or a single word. The Dead Sea Scrolls are about a thousand years older than the Leningrad Codex, yet the Great Isaiah Scroll largely agrees with it, which shows how carefully the text was copied. A few differences do affect meaning, such as who divides the nations in Deuteronomy 32:8, and a modern Bible shows them in its footnotes. In 40 random chapters we surveyed, at least one of five major translations printed a non-Masoretic reading in about 32 verses, and most of the five rarely agree on one.

## The sources, explained

### New Testament (Greek)

#### Textus Receptus

*Printed editions, 1516–1633*

"Received text": Greek New Testaments printed by Erasmus (1516), Stephanus (1550), Beza (1565–1604) and the Elzevirs, whose 1633 preface gave the name. The editions differ slightly from one another, and they rest on a handful of late medieval manuscripts.

**Behind:** KJV (mainly Beza), Russian Synodal, Kulish Ukrainian; LSV together with the Majority Text.

#### Majority (Byzantine) Text

*What most manuscripts read*

The reading found in most surviving manuscripts, which are mostly late Byzantine copies. Close to the Textus Receptus but not the same: it lacks the heavenly witnesses in 1 John 5:7–8. The Robinson–Pierpont edition is public domain.

#### Critical text

*Edited from all manuscripts*

Editors compare every manuscript, giving most weight to the oldest: papyri from the 2nd–3rd centuries and the 4th-century codices Sinaiticus and Vaticanus.

- **Nestle 1904**, public domain; Heritage links words to it.
- **Nestle–Aland 28 / UBS 5**, copyrighted; the basis of ESV, NIV, NASB, LSB, CSB and NRSVUE.
- **SBL Greek New Testament** (2010), CC BY 4.0.

### Old Testament

#### Masoretic Text

*Hebrew copying tradition*

The Hebrew text preserved by Jewish scribes. The Masoretes (about AD 500–1000) kept the consonants they received and added vowels, accents and notes. The consonantal text is far older; some Dead Sea Scrolls are very close to it.

**Manuscripts:** Aleppo Codex (about AD 930, partly lost), Leningrad Codex (AD 1008, the oldest complete one).

**Editions:** Bomberg's Rabbinic Bible (1524–25, behind the KJV), BHS and BHQ, WLC and UXLC (free digital texts).

#### Septuagint

*Greek translations, from the 3rd century BC*

Greek translations of the Hebrew Scriptures, made by different translators: the Law in Alexandria in the 3rd century BC, the rest over the next two centuries. The name ("the Seventy") comes from the legend of 72 translators. It is a collection, not one edition.

**Why it matters:** it often reflects a Hebrew text older than our Hebrew manuscripts; the New Testament often quotes it (Hebrews 1:6 quotes its Deuteronomy 32:43); and it is the Old Testament of the Orthodox Church and of the Church Slavonic Bible.

#### Dead Sea Scrolls

*Manuscripts, about 250 BC to AD 70*

Found from 1947 in caves at Qumran and elsewhere in the Judean Desert: more than 200 biblical manuscripts, covering every Old Testament book except Esther, most in fragments. They are not one text type: some are close to the Masoretic Text, others to the Hebrew behind the Septuagint or to the Samaritan Pentateuch.

#### Samaritan Pentateuch

*The Samaritans' Torah*

Genesis to Deuteronomy as kept by the Samaritan community, in its own script. It is commonly counted as differing from the Masoretic Text in about 6,000 places, mostly spelling, and agreeing with the Septuagint in about 1,900 of them. Its best-known change names Mount Gerizim as the chosen place (Deuteronomy 27:4). Its manuscripts are medieval, such as Nablus 6 (AD 1204).

## Variants that change the meaning

Examples checked in the scroll and Samaritan transcriptions. The last column counts ESV, NIV, NRSVUE, CSB and NET.

| Verse | Hebrew (Masoretic) | Other witness | Who prints the other reading |
|---|---|---|---|
| Genesis 4:8 | Cain spoke to Abel (his words are missing) | Samaritan, Greek: "Let us go out to the field". The scroll 4QGenᵇ agrees with the Hebrew | NIV, NRSVUE, CSB, NET |
| Exodus 1:5 | 70 persons | 4QExodᵇ <span class="he">חמש ושבעים</span>, Greek: 75 (as Acts 7:14 says) | None of the five |
| Deuteronomy 32:8 | sons of Israel | 4QDeutʲ <span class="he">בני אלוהים</span> "sons of God"; Greek "angels of God" | ESV, NRSVUE, NET |
| Deuteronomy 32:43 | a shorter poem | 4QDeutq and Greek add lines ("let all the gods bow down", quoted in Hebrews 1:6) | ESV, NRSVUE |
| 1 Samuel 10:27 | no Nahash paragraph | 4QSamᵃ: a paragraph on Nahash gouging out right eyes | NRSVUE |
| 1 Samuel 17:4 | Goliath six cubits tall | 4QSamᵃ <span class="he">ארבע</span>, Greek: four cubits | NRSVUE, NET |
| Psalm 22:16 | "like a lion" <span class="he">כארי</span> | Naḥal Ḥever scroll <span class="he">כארו</span>; Greek <span class="gr">ὤρυξαν</span> "they dug" | ESV, NIV, CSB ("pierced") |
| Psalm 145:13 | no line for the letter nun | 11QPsᵃ <span class="he">נאמן אלוהים בדבריו</span> and Greek supply it | ESV, NIV, NRSVUE, CSB |
| Isaiah 53:11 | "he shall see" | 1QIsaᵃ, 1QIsaᵇ, 4QIsaᵈ and Greek: "he shall see light" | NIV, CSB |

<p class="note">Heritage is reviewing every Old Testament place where one of these translations prints another witness's reading, roughly 700 verses, and will show them beside the Hebrew.</p>

## What Heritage builds on

Because Heritage is free and open source, it uses public-domain and openly licensed texts. Non-commercial data can sit in a free app if it keeps its own licence and credit.

<p class="legend"><span class="lic pd">Public domain</span> <span class="lic open">Open licence</span> <span class="lic nc">Non-commercial</span> <span class="unconf">not confirmed</span></p>

| Translation | New Testament from | Old Testament from | Licence |
|---|---|---|---|
| Berean Standard Bible | Critical text | WLC and BHS; Septuagint (Rahlfs–Hanhart, Swete), Samaritan and scroll readings in notes | <span class="lic pd">Public domain</span> |
| King James Version (1611) | Textus Receptus, mainly Beza | Bomberg's Rabbinic Bible | <span class="lic pd">Public domain</span> |
| Literal Standard Version (2020) | Textus Receptus and Majority Text | Masoretic, with some Septuagint and scroll readings <span class="unconf">from its preface, not confirmed</span> | <span class="lic open">CC BY-SA 4.0</span> |
| Russian Synodal (1876) | Textus Receptus tradition | Masoretic, with Septuagint and Slavonic additions in brackets | <span class="lic pd">Public domain</span> |
| Kulish, Nechui-Levytsky, Puluj (1903) | Greek, with Textus Receptus readings | Hebrew, partly following other translations <span class="unconf">not confirmed</span> | <span class="lic pd">Public domain</span> |
| Ohiienko (1962) | Reportedly Nestle, keeping some traditional readings <span class="unconf">not confirmed</span> | Masoretic (Kittel's Biblia Hebraica) <span class="unconf">not confirmed</span> | <span class="lic open">CC BY-SA 3.0</span> for pre-1991 editions only, by Ukrainian Bible Society permission (2013); later disputed on Wikisource |

| Original-language source | What it is | Licence |
|---|---|---|
| UXLC 2.6 (tanach.us) | Leningrad Codex in Unicode, corrected against the manuscript; our Hebrew base | <span class="lic pd">Free to copy</span> |
| Open Scriptures Hebrew Bible | WLC 4.20 with word ids and grammar | <span class="lic pd">Text PD</span> <span class="lic open">CC BY 4.0</span> |
| Nestle 1904 (Biblical Humanities) | Greek New Testament with grammar | <span class="lic pd">Text PD</span> <span class="lic open">CC0 data</span> |
| Swete's Septuagint (First1KGreek) | Mainly Codex Vaticanus | <span class="lic open">CC BY-SA 4.0</span> |
| Dead Sea Scrolls (ETCBC, Abegg) | Transcriptions of the biblical scrolls | <span class="lic nc">CC BY-NC 4.0</span> |
| Samaritan Pentateuch (CACCHT) | Two manuscripts, plus Florentin & Tal's differences | <span class="lic nc">CC BY-NC 4.0</span> |

<p class="note">Figures come from our own checks in December 2026. Licences are as read on each project's pages; this is not legal advice. Rows marked "not confirmed" come from a separate research summary and still need a primary source.</p>
