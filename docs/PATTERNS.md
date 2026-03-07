# AI Analyst Academy Code Patterns

> For AI coding agents: Patterns specific to AI Analyst Academy.
>
> **For generic patterns, see shared indices:**
> - `.shared/agents-indices/sveltekit-svelte5.md` - Svelte 5 runes, SvelteKit patterns
> - `.shared/agents-indices/supabase.md` - Supabase client patterns
> - `.shared/agents-indices/typescript-patterns.md` - TypeScript conventions

## Table of Contents

1. [Learning Component Patterns](#learning-component-patterns)
2. [Content Types](#content-types)
3. [Academy-Specific Anti-Patterns](#academy-specific-anti-patterns)

---

## Learning Component Patterns

### Object Props Pattern

Learning components accept whole objects, not destructured properties.

```svelte
<!-- Component definition -->
<script lang="ts">
  interface Props {
    concept: ConceptDefinition;  // NOT term, definition, etc.
    understood?: boolean;
    onToggle?: (id: string, understood: boolean) => void;
  }

  let { concept, understood = false, onToggle }: Props = $props();
</script>

<div class="concept-card">
  <h3>{concept.term}</h3>
  <p>{@html concept.htmlDefinition}</p>
</div>
```

```svelte
<!-- Usage -->
{#each concepts as concept (concept.id)}
  <ConceptCard
    {concept}
    understood={understoodSet.has(concept.id)}
    onToggle={handleToggle}
  />
{/each}
```

### Callback Props for Learning Components

| Component | Callback | Signature |
|-----------|----------|-----------|
| `ConceptCard` | `onToggleUnderstanding` | `(id: string, understood: boolean) => void` |
| `ExerciseBlock` | `onToggleComplete` | `(id: string, completed: boolean) => void` |
| `ChecklistBlock` | `onToggleItem` | `(checklistId: string, itemId: string, completed: boolean) => void` |
| `SectionNav` | `onSectionClick` | `(sectionId: string) => void` |

### Module Page State Pattern

```svelte
<script lang="ts">
  let viewedSections = $state<Set<string>>(new Set());
  let conceptsUnderstood = $state<Set<string>>(new Set());

  function handleConceptToggle(conceptId: string, understood: boolean) {
    const next = new Set(conceptsUnderstood);
    if (understood) next.add(conceptId);
    else next.delete(conceptId);
    conceptsUnderstood = next;
  }
</script>

<!-- Convert Set to Array for SectionNav -->
<SectionNav
  sections={data.module.sections}
  activeSection={currentSectionId}
  viewedSections={[...viewedSections]}
  onSectionClick={handleSectionChange}
/>

<!-- Pass whole object for ConceptCard -->
{#each data.module.concepts as concept (concept.id)}
  <ConceptCard
    {concept}
    understood={conceptsUnderstood.has(concept.id)}
    onToggleUnderstanding={handleConceptToggle}
  />
{/each}
```

---

## Content Types

All content types are defined in `src/lib/content/types.ts`:

```typescript
export interface Module {
  id: string;
  title: string;
  description: string;
  phase: number;
  order: number;
  sections: ContentSection[];
  concepts: ConceptDefinition[];
  exercises: Exercise[];
  checklists: Checklist[];
}

export interface ContentSection {
  id: string;
  title: string;
  type: 'why' | 'what' | 'how' | 'generic';
  content: string;
  htmlContent: string;
}

export interface ConceptDefinition {
  id: string;
  term: string;
  definition: string;
  htmlDefinition: string;
}

export interface Exercise {
  id: string;
  title: string;
  type?: ExerciseType;
  scenario?: string;
  instructions: string;
  htmlInstructions: string;
}

export type ExerciseType =
  | 'calculation'
  | 'analysis'
  | 'design'
  | 'practice'
  | 'reflection';

export interface Checklist {
  id: string;
  title: string;
  items: ChecklistItem[];
}

export interface ChecklistItem {
  id: string;
  text: string;
  htmlText: string;
}

export interface Lab {
  id: string;
  slug: string;
  title: string;
  description: string;
  phase: number;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimatedTime: string;
  objectives: string[];
  sections: ContentSection[];
}
```

### Phase Colors

```css
/* Set phase color via class */
.phase-1 { --phase-color: var(--color-phase-1); --phase-light: var(--color-phase-1-light); }
.phase-2 { --phase-color: var(--color-phase-2); --phase-light: var(--color-phase-2-light); }
.phase-3 { --phase-color: var(--color-phase-3); --phase-light: var(--color-phase-3-light); }
.phase-4 { --phase-color: var(--color-phase-4); --phase-light: var(--color-phase-4-light); }

/* Then use the variable */
.phase-badge {
  background-color: var(--phase-light);
  color: var(--phase-color);
  border: 1px solid var(--phase-color);
}
```

---

## Academy-Specific Anti-Patterns

### Destructuring Object Props

```svelte
<!-- WRONG: Passing individual properties -->
<ConceptCard
  term={concept.term}
  definition={concept.definition}
  id={concept.id}
/>

<!-- CORRECT: Pass the whole object -->
<ConceptCard {concept} />
```

### Passing Set Where Array Expected

```svelte
<!-- WRONG: Component expects array -->
<SectionNav viewedSections={viewedSections} />

<!-- CORRECT: Convert Set to Array -->
<SectionNav viewedSections={[...viewedSections]} />
```

### Wrong Callback Prop Name

```svelte
<!-- WRONG: Using incorrect prop name -->
<SectionNav onSectionChange={handleChange} />

<!-- CORRECT: Match exact prop name -->
<SectionNav onSectionClick={handleChange} />
```

---

## Related Documentation

- [CLAUDE.md](../CLAUDE.md) - Full development guide
- [DESIGN_TOKENS.md](./DESIGN_TOKENS.md) - Design token reference
- [LEARNING_UX_PRINCIPLES.md](./LEARNING_UX_PRINCIPLES.md) - Learning UX design principles
