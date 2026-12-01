---
name: Agentry
category: AI
summary: Give Agentry AI agents durable memory and tool results in Basalt, with per-agent branches for safe experiments.
mark: { glyph: loop, hue: 230 }
maintainer: Community
website: https://agentry.example
install: npm install @agentry/basalt
status: Beta
order: 8
---

`@agentry/basalt` implements Agentry's memory and checkpoint interfaces on top of Basalt.

```ts
import { Agent } from 'agentry';
import { basaltMemory } from '@agentry/basalt';

const agent = new Agent({ memory: basaltMemory({ table: 'agent_memory', vectors: true }) });
```

- Conversation history and tool results are stored as rows, with embeddings for recall.
- Run evaluations on a branch so experimental agents never touch production memory.
