---
company: Lumora
title: Lumora serves two million AI notebooks from the nearest region
summary: The AI note-taking app moved embeddings and user data into one Basalt database and cut retrieval latency by 78%.
industry: AI productivity
location: Berlin, Germany
size: 85 employees
customerSince: 2024
logo: { glyph: orbit, weight: 600 }
stats:
  - { value: '78%', label: faster retrieval for AI answers }
  - { value: '4 → 1', label: services in the retrieval pipeline }
  - { value: '2.1M', label: notebooks with embeddings }
quote:
  text: Vector search in the same database as our users table means one less system on call. Our retrieval pipeline went from four services to one query.
  name: Leo Marchetti
  role: CTO, Lumora
uses: [Vector search, Read replicas, Branching]
order: 1
featured: true
---

## The challenge

Lumora's assistant answers questions about a user's own notes. The original pipeline wrote notes to Postgres, queued them for embedding, copied the vectors into a separate vector store and joined the results back in application code. Every hop added latency and every queue added a way for answers to go stale — users would delete a note and still see it quoted minutes later.

## The solution

The team moved notes, permissions and embeddings into a single Basalt database with replicas in Frankfurt, Virginia and Singapore. Retrieval became one SQL query that filters by workspace inside the vector index, then joins titles and sharing rules in the same round trip.

Branching made the migration safe: every step was rehearsed against a branch of production before it ran.

## The results

- **78% lower** p95 retrieval latency, from 210 ms to 46 ms.
- **No more stale answers** — deletes and permission changes apply to search the moment they commit.
- **Three fewer services** to deploy, monitor and pay for.
