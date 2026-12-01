---
company: Parcelwise
title: Parcelwise cut checkout latency by 63% for merchants in 40 countries
summary: The shipping API moved rate lookups and label history to Basalt replicas next to its edge functions.
industry: Logistics API
location: Toronto, Canada
size: 140 employees
customerSince: 2023
logo: { glyph: stack, weight: 700, lowercase: true }
stats:
  - { value: '63%', label: lower checkout latency }
  - { value: '9 ms', label: p99 rate lookup }
  - { value: '40', label: countries served from the edge }
quote:
  text: The query console is the first database UI our product managers actually open. They answer their own questions now.
  name: Clara Voss
  role: Head of Data, Parcelwise
uses: [Read replicas, Query console, Point-in-time restore]
order: 2
featured: true
---

## The challenge

Parcelwise calculates shipping rates during checkout for thousands of online stores. Its rate tables lived in a single region, so a shopper in Sydney waited on a round trip to Virginia before seeing delivery options — on the most conversion-sensitive page of the store.

## The solution

Rate tables and carrier rules now live in Basalt with replicas in eight regions, read by edge functions in the same locations. Writes from the internal pricing tool go to the primary and reach every replica in under 100 ms.

## The results

- Checkout rate lookups fell from a p99 of 240 ms to **9 ms**.
- Merchants saw a measurable lift in checkout completion in Asia-Pacific.
- Point-in-time restore turned a bad bulk import from a two-day incident into a two-minute fix.
