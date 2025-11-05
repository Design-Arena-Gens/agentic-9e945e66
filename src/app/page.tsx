export default function Home() {
  const sections = [
    {
      label: "Hook (0-5s)",
      beats: [
        "Camera snaps to your face, neon text slam cuts on screen: \"STOP SCROLLING. Prove you could pass the Midnight Analyst exam.\"",
        "Deliver line with urgency: \"I built nine rapid-fire questions--get six right or hand in your badge.\"",
      ],
    },
    {
      label: "Challenge Setup (5-10s)",
      beats: [
        "Swipe a stack of cards into frame: \"No pausing, no rewinds. Ready? Grab a finger counter--let's audit that brain.\"",
      ],
    },
    {
      label: "Question 1 (10-18s)",
      beats: [
        "On screen: \"Q1 - Red flag meeting.\"",
        "Voice: \"Your client DMs 'Need this now' at 11:59 PM. Do you: A) Reply 'On it' before reading, B) Ask for scope, or C) Spin up a new deck blind?\"",
        "Answer cue: \"Midnight Analysts survive on clarity--B wins.\"",
      ],
    },
    {
      label: "Question 2 (18-26s)",
      beats: [
        "On screen: \"Q2 - Signal vs noise.\"",
        "Voice: \"Dashboards spike 30% in green. What's your first move: A) Pop champagne, B) Check data source health, C) Tweet the chart?\"",
        "Answer cue: \"B again. Celebrate later, validate first.\"",
      ],
    },
    {
      label: "Question 3 (26-34s)",
      beats: [
        "On screen: \"Q3 - Micro-silence.\"",
        "Voice: \"Standup silence after your update. Do you: A) Fill the void, B) Ask 'Need detail?', C) End call?\"",
        "Answer cue: \"A confident check-in--B keeps momentum.\"",
      ],
    },
    {
      label: "Mid Engagement (34-38s)",
      beats: [
        "Beat: \"Score check! If you already nailed three, tap the heart. This feed needs more certified night owls.\"",
      ],
    },
    {
      label: "Question 4 (38-46s)",
      beats: [
        "On screen: \"Q4 - Inbox triage.\"",
        "Voice: \"Three emails: VP, vendor, teammate. Who wins the midnight reply: A) VP, B) Vendor, C) Teammate with blockers?\"",
        "Answer cue: \"C. Clear the blocker, guard the org.\"",
      ],
    },
    {
      label: "Question 5 (46-54s)",
      beats: [
        "On screen: \"Q5 - Crisis math.\"",
        "Voice: \"System down. Do you: A) Spin up incident room, B) Draft apology, C) Wait for status page?\"",
        "Answer cue: \"A--leaders light up war rooms instantly.\"",
      ],
    },
    {
      label: "Question 6 (54-1:00)",
      beats: [
        "On screen: \"Q6 - Noise cancelling.\"",
        "Voice: \"Friend slacks 'This can wait'. You: A) Snooze thread, B) Acknowledge with ETA, C) Dive immediately?\"",
        "Answer cue: \"B--respect the human, control the clock.\"",
      ],
    },
    {
      label: "Share CTA (1:00-1:04)",
      beats: [
        "Line: \"Know someone bragging they'd ace this? Share it and tag them--let's see receipts.\"",
      ],
    },
    {
      label: "Question 7 (1:04-1:08)",
      beats: [
        "On screen: \"Q7 - Decision speed.\"",
        "Voice: \"Data shows split verdict. You: A) Delay for perfect info, B) Make a reversible call, C) Crowdsource?\"",
        "Answer cue: \"B--bias for action, not chaos.\"",
      ],
    },
    {
      label: "Question 8 (1:08-1:12)",
      beats: [
        "On screen: \"Q8 - Sleep audit.\"",
        "Voice: \"Two-hour turn on critical fix. Do you: A) Pull personal all-nighter, B) Hand off to rested teammate, C) Outsource?\"",
        "Answer cue: \"B. Midnight Analysts rotate cover to stay lethal.\"",
      ],
    },
    {
      label: "Question 9 + Comment CTA (1:12-1:15)",
      beats: [
        "On screen: \"Final Q - Pattern recognition.\"",
        "Voice: \"You spot a third silent trend in logs. What is it? A) Latency creep, B) Credential stuffing, C) Phantom batch job?\"",
        "Answer cue: \"It's A--latency creep tipped the first domino. Type 'latency creep' in the comments so I know you caught it.\"",
      ],
    },
    {
      label: "Outro (1:15)",
      beats: [
        "Closing hit: \"Six or more? Welcome to the night shift elite. Missed it? Rewind--this exam doesn't sleep.\"",
      ],
    },
  ];

  return (
    <main className="min-h-screen bg-slate-950 p-6 text-slate-100 md:p-12">
      <div className="mx-auto flex max-w-5xl flex-col gap-12">
        <header className="text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-400">
            TikTok Quiz Script
          </p>
          <h1 className="mt-3 text-4xl font-black sm:text-5xl">
            Midnight Analyst Challenge
          </h1>
          <p className="mt-6 text-lg text-slate-300 sm:text-xl">
            1 minute 15 seconds max. Keep delivery punchy, text overlays bold,
            and energy relentless. Use these beats as on-camera dialogue and b-roll
            prompts.
          </p>
        </header>
        <section className="grid gap-8">
          {sections.map((section) => (
            <article
              key={section.label}
              className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-[0_20px_45px_-20px_rgba(15,15,45,0.9)] backdrop-blur"
            >
              <h2 className="text-lg font-bold uppercase tracking-wide text-sky-300">
                {section.label}
              </h2>
              <ul className="mt-4 space-y-3 text-base leading-relaxed text-slate-200">
                {section.beats.map((beat, index) => (
                  <li key={index} className="flex gap-3">
                    <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-sky-300" />
                    <span>{beat}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
