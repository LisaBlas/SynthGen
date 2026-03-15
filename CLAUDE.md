# SynthGen Project Context

## Project Overview

**SynthGen** is an AI-powered synthesizer patch generator that converts text prompts into visual synth patch representations. Users describe a sound (e.g., "deadmau5 pluck", "lofi pad") and receive a professional synth patch with visual feedback.

**Current State:** MVP completed with visual modules
**Next Phase:** Preset dataset implementation for improved accuracy and cost reduction

---

## Tech Stack

- **Framework:** Next.js 14 (App Router) + React 19
- **Styling:** Tailwind CSS 4
- **AI:** OpenAI GPT-4o-mini + text-embedding-3-small (planned)
- **Validation:** Zod
- **Visualization:** Canvas 2D API
- **Runtime:** Vercel Edge Functions
- **Language:** TypeScript

---

## What's Been Built

### Core Features ✅

1. **AI Patch Generation**
   - OpenAI GPT-4o-mini integration
   - Few-shot learning with 5 example presets
   - Zod schema validation
   - Cost: ~$0.0001 per generation

2. **Visual Modules System**
   - `WaveformVisualizer`: Animated oscillator waveforms with unison voices
   - `FilterCurve`: Frequency response visualization
   - `EnvelopeGraph`: ADSR curve display
   - `EffectsVisual`: Reverb/delay visualization
   - Canvas-based rendering at 400×200px resolution
   - Subtle animations using requestAnimationFrame

3. **UI Components**
   - `PromptInput`: Text input with example prompts
   - `PatchDisplay`: 2×2 grid layout for visual modules
   - `ModulesList`: Left sidebar showing active modules
   - `LoadingState`: Spinner during generation
   - Responsive design (mobile + desktop)

4. **Data Schema**
   ```typescript
   {
     patch_name: string;
     oscillator: { waveform, unison_voices, detune, level };
     filter: { type, cutoff, resonance };
     amp_envelope: { attack, decay, sustain, release };
     effects: { reverb, delay };
   }
   ```

### File Structure

```
synthgen/
├── app/
│   ├── page.tsx                          # Main app UI
│   ├── layout.tsx                        # Root layout
│   └── api/generate/route.ts             # OpenAI generation endpoint
├── components/
│   ├── PromptInput.tsx                   # User input component
│   ├── PatchDisplay.tsx                  # Patch visualization grid
│   ├── ModulesList.tsx                   # Sidebar navigation
│   ├── LoadingState.tsx                  # Loading spinner
│   ├── ModuleCard.tsx                    # Legacy text display (unused)
│   └── visuals/
│       ├── VisualModule.tsx              # Wrapper for canvas modules
│       ├── WaveformVisualizer.tsx        # Oscillator visual
│       ├── FilterCurve.tsx               # Filter visual
│       ├── EnvelopeGraph.tsx             # Envelope visual
│       ├── EffectsVisual.tsx             # Effects visual
│       └── utils/
│           ├── canvas.ts                 # Canvas setup utilities
│           └── waveforms.ts              # Waveform generation
├── lib/
│   ├── schema.ts                         # Zod validation schema
│   ├── types.ts                          # TypeScript type definitions
│   ├── prompts.ts                        # GPT system prompt + examples
│   └── moduleStatus.ts                   # Active module tracking
└── .env.local                            # OPENAI_API_KEY (not in repo)
```

---

## What's Not Built (Planned Features)

### High Priority 🔥

1. **Preset Dataset System** (see `preset-dataset-approach.md`)
   - Vector embedding-based search
   - 50-100 preset database
   - Hybrid mode: preset matching + GPT refinement
   - Expected improvements:
     - 50% cost reduction
     - 95% accuracy (vs 70% with pure GPT)
     - Sub-200ms latency for preset-only mode
   - **Files to create:**
     - `lib/presets/database.json`
     - `lib/presets/embeddings.json`
     - `scripts/build-embeddings.ts`
     - `scripts/parse-vital-presets.ts`
     - `app/api/generate-preset/route.ts`
     - `app/api/generate-hybrid/route.ts`

2. **Deployment**
   - Vercel deployment
   - Environment variables setup
   - Production testing

### Phase 2 (Future)

- Audio playback (Tone.js or Web Audio API)
- `.vital` preset file export
- Patch library (save/browse)
- Share patches via URL

### Phase 3 (Future)

- Interactive knobs/sliders
- Real-time parameter editing
- Multiple oscillators
- Advanced modulation routing

---

## Development Guidelines

### Code Style

- **Concise, production-minded code**
- Prefer existing patterns over new abstractions
- No unnecessary comments (code should be self-documenting)
- Use TypeScript strictly (no `any` types)
- Component naming: PascalCase for components, camelCase for utilities

### Visual Design Language

- **Color scheme:**
  ```ts
  background: #0a0a0f (gray-950)
  primary: #22d3ee (cyan-400)
  secondary: #3b82f6 (blue-500)
  grid: #1f2937 (gray-800)
  text: #9ca3af (gray-400)
  ```
- **Aesthetic:** Hardware synth UI (Moog, Sequential, Arturia)
- **Animation:** Subtle and purposeful (no gratuitous effects)
- Canvas resolution: 400×200px (CSS scales for responsive)

### Performance

- Use `useRef` for canvas elements (avoid re-renders)
- Memoize expensive calculations
- requestAnimationFrame for animations only where needed
- No external visualization libraries (pure Canvas 2D)

### API Costs

- Pure GPT-4o-mini: $0.0001/generation (~660 tokens)
- Embedding (planned): $0.000002/generation
- Hybrid (planned): $0.00005/generation
- Budget-conscious: Always validate before deploying changes

---

## Common Tasks

### Add a New Visual Module

1. Create component in `components/visuals/`
2. Use `setupCanvas` and `clearCanvas` from `utils/canvas.ts`
3. Follow existing color scheme from `COLORS` constant
4. Wrap in `VisualModule` for consistent styling
5. Add to `PatchDisplay.tsx` grid

### Modify Patch Schema

1. Update `lib/schema.ts` (Zod schema)
2. Update `lib/types.ts` (TypeScript types)
3. Update `lib/prompts.ts` (GPT system prompt + examples)
4. Update visual components to handle new fields
5. Test with all example prompts

### Add New Example Presets

1. Edit `lib/prompts.ts` → `FEW_SHOT_EXAMPLES`
2. Format: user prompt + assistant JSON response
3. Ensure JSON matches schema exactly
4. Keep examples diverse (bass, lead, pad, pluck, etc.)

---

## Known Limitations

1. **Single oscillator only** (simplified for MVP)
2. **No audio playback** (visual-only representation)
3. **Limited parameter range** (basic synth controls)
4. **No persistence** (patches not saved between sessions)
5. **GPT accuracy ~70%** (hybrid system will improve this)

---

## Environment Setup

### Required

```bash
# .env.local
OPENAI_API_KEY=sk-proj-xxxxxxxxxxxxx
```

### Development

```bash
npm run dev          # Start dev server
npm run build        # Production build
npm run lint         # ESLint check
```

---

## Next Immediate Steps

### Priority 1: Preset Dataset (High Impact)

1. Create `lib/presets/database.json` with 20 manual entries
   - Reuse existing few-shot examples
   - Add rich descriptions for better embeddings
   - Include tags for categorization

2. Build `scripts/build-embeddings.ts`
   - Use OpenAI text-embedding-3-small
   - Generate embeddings for all presets
   - Save to `lib/presets/embeddings.json`

3. Implement `/api/generate-preset` route
   - Cosine similarity search
   - Return best matching preset
   - Include confidence score in metadata

4. Test accuracy vs pure GPT
   - A/B comparison
   - Cost analysis
   - Latency measurement

### Priority 2: Deploy to Vercel

1. Create Vercel project
2. Add `OPENAI_API_KEY` environment variable
3. Deploy and test production build
4. Set up custom domain (optional)

---

## Architecture Decisions

### Why Canvas over SVG?

- Better animation performance
- Simpler waveform rendering
- Lower overhead for real-time updates
- Can add SVG overlays later if needed

### Why GPT-4o-mini over GPT-4?

- 100x cheaper ($0.0001 vs $0.01)
- Fast enough for MVP (<2s latency)
- Good enough accuracy with few-shot examples
- Easy to upgrade later if needed

### Why Preset Dataset?

- **Reliability:** Deterministic results for common sounds
- **Cost:** 50-100x cheaper than pure GPT
- **Speed:** Sub-200ms for preset-only mode
- **Scalability:** Can grow to 1000+ presets easily

### Why Edge Functions?

- Lower latency (deployed globally)
- Auto-scaling
- No cold starts
- Perfect for simple API routes

---

## Troubleshooting

### "Invalid JSON" Errors

- Check GPT response in dev console
- Validate against Zod schema manually
- Add more few-shot examples for edge cases
- Increase max_tokens if response is truncated

### Canvas Rendering Issues

- Verify canvas dimensions (400×200)
- Check `setupCanvas` called in useEffect
- Ensure cleanup in useEffect return
- Use `clearCanvas` before each frame

### Slow Generation

- Check OpenAI API latency
- Verify edge runtime is enabled
- Consider caching frequent prompts
- Monitor token usage

---

## References

- **Planning docs:**
  - `build-plan.md` - Original MVP plan
  - `visual-modules-plan.md` - Canvas visualization strategy
  - `preset-dataset-approach.md` - Hybrid generation system

- **External resources:**
  - OpenAI API: https://platform.openai.com/docs
  - Vital synth: https://vital.audio
  - Canvas API: https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API

---

## Project Philosophy

**Leverage > Effort**
- Use presets instead of pure AI when possible
- Reuse patterns from existing components
- Avoid premature optimization

**Revenue-Minded**
- Monitor API costs per generation
- Optimize for cost/quality tradeoff
- Design for eventual monetization

**Iterate Fast**
- Ship small, testable increments
- Visual feedback on every change
- Acceptable technical debt early on

**Production-Ready Mindset**
- Error handling from day one
- Type safety everywhere
- Performance considerations upfront

---

## Contact & Support

- Report issues: Create GitHub issue in repo
- Feature requests: Discuss in planning docs first
- API questions: Check OpenAI docs, then ask
