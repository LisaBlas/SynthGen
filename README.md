# SynthGen

AI-Powered Synth Patch Generator - Turn text prompts into synthesizer patches.

## Features

- 🎹 Generate synth patches from text descriptions
- 🤖 Powered by OpenAI GPT-4o-mini
- 🎨 Beautiful dark-themed UI
- ⚡ Fast generation (<3 seconds)
- 💰 Ultra-low cost (~$0.0001 per patch)

## Tech Stack

- **Frontend:** Next.js 14 + React + Tailwind CSS
- **AI:** OpenAI GPT-4o-mini
- **Backend:** Vercel Edge Functions
- **Validation:** Zod

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Environment Variables

Copy the example environment file and add your OpenAI API key:

```bash
cp .env.local.example .env.local
```

Then edit `.env.local` and add your OpenAI API key:

```
OPENAI_API_KEY=sk-proj-your-actual-key-here
```

Get your API key from: https://platform.openai.com/api-keys

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

1. Enter a description of the sound you want (e.g., "deadmau5 pluck", "lofi pad", "acid bass")
2. Click "Generate Patch" or press Enter
3. View your generated synth patch with all parameters

### Example Prompts

- `deadmau5 pluck` - Classic EDM pluck sound
- `lofi pad` - Warm, atmospheric pad
- `acid bass` - Classic 303-style bass
- `dubstep wobble` - Heavy wobble bass
- `80s synth lead` - Retro synth lead

## Project Structure

```
synthgen/
├── app/
│   ├── page.tsx              # Main UI
│   ├── layout.tsx            # Root layout
│   ├── globals.css           # Global styles
│   └── api/
│       └── generate/
│           └── route.ts      # OpenAI API route
├── components/
│   ├── PromptInput.tsx       # Text input + generate button
│   ├── PatchDisplay.tsx      # Renders all modules
│   ├── ModuleCard.tsx        # Single module display
│   └── LoadingState.tsx      # Loading spinner
├── lib/
│   ├── schema.ts             # Zod validation schema
│   ├── prompts.ts            # System prompt + examples
│   └── types.ts              # TypeScript types
└── .env.local                # Environment variables
```

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Import your repository
4. Add `OPENAI_API_KEY` environment variable in project settings
5. Deploy!

```bash
# Or use Vercel CLI
npx vercel deploy
```

## Cost Estimates

- **Per generation:** ~$0.0001 (0.01¢)
- **100 generations:** $0.01
- **1,000 generations:** $0.10

Very affordable for testing and prototyping!

## Future Roadmap

### Phase 2
- Audio playback (Tone.js/Web Audio API)
- .vital preset file export
- Patch library (save/browse)

### Phase 3
- Interactive parameter controls
- Multiple oscillators
- Modulation routing visualization

### Phase 4
- User accounts + saved patches
- Share patches via URL
- Community patch library

## License

MIT

## Author

Built with Claude Code
