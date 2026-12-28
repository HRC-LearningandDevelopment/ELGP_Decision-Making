/* Decision Making And Problem Solving (ELGP 2026, Workshop 1) · all course text lives here. Edit words here, not in index.html. */
window.DMPS_COURSE = {
  title: 'Decision Making And Problem Solving',
  kicker: 'ELGP 2026 · Specialist To ATL · About 70 Minutes',
  certLines: ['Decision Making', 'And Problem Solving'],
  certSub: 'Emerging Leaders Growth Programme · 2026',
  fileSlug: 'ELGP-Decision-Making-And-Problem-Solving',
  storeKey: 'hrc-elgp-dmps-v1',
  passMark: 80,
  maxAttempts: 2,
  // Paste the Apps Script web app URL (ends in /exec) between the quotes to turn on Google Sheets tracking. See README.
  sheetUrl: '',
  speakers: {
    narrator: { name: 'Narrator', role: 'Course Guide', tone: 'cyan', voice: 'Matilda' },
    meera: { name: 'Meera', role: 'Team Lead, HRC', tone: 'teal', voice: 'Jessica', img: 'assets/people/meera.png' },
    ravi: { name: 'Ravi', role: 'Specialist, HRC', tone: 'violet', voice: 'Chris', img: 'assets/people/ravi.png' },
    karen: { name: 'Karen', role: 'CFO, Client X', tone: 'pink', voice: 'Sarah', img: 'assets/people/karen.png' }
  },
  groups: [
    { label: 'Start', mods: ['welcome', 'open'] },
    { label: 'Part 1: Think Like An ATL', mods: ['symptom', 'casefile'] },
    { label: 'Part 2: Find The Cause', mods: ['whys', 'fishbone'] },
    { label: 'Part 3: Decide And Act', mods: ['fixflag', 'capstone'] },
    { label: 'Wrap-Up', mods: ['closed', 'final', 'results'] }
  ],
  nextSteps: [
    'Take your recurring problem through the 5 Whys this week, using facts you can show.',
    'Send one 3-line flag about a real pattern in your queue.',
    'Bring both to your mentor when you discuss assignment DI-01, your denial triage queue for one payer.'
  ],
  modules: {
    welcome: { title: 'Welcome', mins: 3, hero: true, pages: [[
      { t: 'lede', html: 'Find the real cause, decide with confidence, and raise the right things early.' },
      { t: 'p', html: 'This course is for Specialists and Senior Specialists preparing for the Assistant Team Lead (ATL) role. As a Specialist, you solve problems in your own queue. As an ATL, you solve them for a whole team.' },
      { t: 'signin' },
      { t: 'callout', tone: 'key', html: '<strong>Stay on this screen.</strong> If you switch to another tab or app, the course pauses and blurs until you come back. Need a break? Use <strong>Save And Exit</strong> in the menu.' },
      { t: 'h3', text: 'How It Works' },
      { t: 'flow', items: [
        '<strong>Open a case.</strong> Denials at Client X have nearly doubled, and nobody knows why. You’ll investigate.',
        '<strong>Learn two tools.</strong> The 5 Whys and the fishbone diagram help you find the real cause.',
        '<strong>Cover for your ATL.</strong> Rank ten accounts, spot the pattern and brief your Team Lead.',
        '<strong>Take the knowledge check.</strong> 10 questions, 80% to pass, 2 attempts. Your scores and total time appear at the end.'
      ] },
      { t: 'h3', text: 'By The End, You Will Be Able To' },
      { t: 'objectives', items: [
        '<strong>Tell</strong> a symptom from a root cause, so problems get fixed once and not every week.',
        '<strong>Use</strong> the 5 Whys and the fishbone diagram to find real causes.',
        '<strong>Decide</strong> what’s yours to fix and what to flag early.',
        '<strong>Prioritise</strong> like an ATL, by value and timely-filing risk.'
      ] }
    ]] },

    open: { title: 'The Denial That Kept Coming Back', mins: 3, pages: [[
      { t: 'lede', html: 'Ravi is having his best week ever. So why is the client worried?' },
      { t: 'av', id: 'av-dm-open', kind: 'Scenario', title: 'The Denial That Kept Coming Back', mins: '1 min', lines: [
        { sp: 'narrator', emo: 'neutral', beat: 'Tuesday, 9:05 AM', tag: 'calm, curious', text: 'Tuesday morning. Ravi opens his queue and finds a Payer B denial. Authorization missing.' },
        { sp: 'ravi', emo: 'neutral', beat: '“I know this one.”', tag: 'focused, brisk', text: 'Okay, I know this one. Find the number, add it, resubmit. Done.' },
        { sp: 'narrator', emo: 'neutral', beat: '1, then 4, then 9', tag: 'steady, building', text: 'On Wednesday, he fixes four more. On Thursday, nine. By Friday, he’s the fastest person on the team.' },
        { sp: 'ravi', emo: 'excited', beat: '22 fixed this week', tag: 'proud, a little tired', text: 'Twenty-two fixed this week! That’s my best week ever.' },
        { sp: 'meera', emo: 'curious', beat: '“Why do we have 22?”', tag: 'warm, curious', text: 'That’s a lot of work, Ravi, thank you. Can I ask you something? Why do we have twenty-two?' },
        { sp: 'ravi', emo: 'thoughtful', beat: '“I never stopped to ask.”', tag: 'thoughtful, honest', text: 'Honestly? I never stopped to ask.' },
        { sp: 'karen', emo: 'serious', beat: 'Client X: 6% to 11%', tag: 'firm, concerned', text: 'Our denials went from six percent to eleven in three weeks. What’s going on?' },
        { sp: 'narrator', emo: 'thoughtful', beat: 'The question he didn’t ask', tag: 'thoughtfully, warm', text: 'Ravi fixed every claim in front of him, and the problem kept growing. This course is about the question he didn’t ask.' }
      ], ask: { q: 'Ravi fixed 22 claims. Why did the denials keep growing?', opts: [
        { text: 'He should have asked others to help, so the backlog could be cleared sooner', fb: 'More hands would clear these claims faster. New ones would still arrive every day, because nothing is stopping them.' },
        { text: 'He should have called Payer B, so the denied claims could be reprocessed', fb: 'That might recover these 22. The next claims would be denied for the same reason.' },
        { text: 'He corrected each claim, but whatever was causing the denials was still there', ok: true, fb: 'Yes. Each fix was right for that claim. Nobody had looked at what was creating them.' }
      ] } }
    ]] },

    symptom: { title: 'Symptom Or Cause?', mins: 6, pages: [
      [
        { t: 'lede', html: 'Most problems in RCM keep coming back because we fix the symptom.' },
        { t: 'cards', items: [
          { tone: 'pink', kicker: 'Symptom', title: 'Tells You Something Is Wrong', note: 'You can see it, count it or hear about it. Fixing it feels good, but it returns.' },
          { tone: 'green', kicker: 'Cause', title: 'Tells You Why, And What To Fix', note: 'Remove it and the symptom stops. It usually points to a process or a system.' }
        ] },
        { t: 'buckets', id: 'b-symptom', title: 'Symptom Or Cause?', inst: 'Sort each statement. Drag it, or select it and then select a box.', buckets: [
          { id: 's', title: 'Symptom', sub: 'Something is wrong', tone: 'pink' }, { id: 'c', title: 'Cause', sub: 'Why, and what to fix', tone: 'green' }
        ], chips: [
          { text: '“Denials are up 80% this month.”', b: 's', why: 'It says something is wrong, but not why.' },
          { text: '“The authorization number hasn’t reached the claim since the new system went live.”', b: 'c', why: 'Fix this and the denials stop.' },
          { text: '“Our team is too slow on appeals.”', b: 's', why: 'It’s also an assumption that blames people before anyone has checked the evidence.' },
          { text: '“The posting file download still runs at the old time after the US time change.”', b: 'c', why: 'Change the download time and posting is on time again.' },
          { text: '“The client is unhappy with us.”', b: 's', why: 'It’s important, but it doesn’t tell you what made them unhappy.' },
          { text: '“Claims for new providers leave before their enrolment is confirmed.”', b: 'c', why: 'It names the gap in the process, so you know what to change.' },
          { text: '“We rework the same type of claim every week.”', b: 's', why: 'Rework is a sign of a cause nobody has fixed yet.' }
        ], kp: [
          'If you fix it and it comes back, it was a symptom.',
          '“The team is slow” sounds like a cause. Ask what is making the work slow.',
          'A real cause tells you what to change.'
        ] }
      ],
      [
        { t: 'h3', text: 'The Same Problem Looks Different From The Next Seat Up' },
        { t: 'p', html: 'Moving from Specialist to ATL isn’t about working more accounts. It’s about seeing the work differently.' },
        { t: 'match', id: 'm-mindset', title: 'Make The Shift', inst: 'Match each Specialist habit to what an ATL does instead.', pairs: [
          { term: 'Fix The Claim In Front Of Me', def: 'Ask why it went wrong, and stop it happening again' },
          { term: 'Work My Queue In Order', def: 'Work the team’s queue by value and deadline' },
          { term: 'Notice A Problem', def: 'Spot the pattern across many claims' },
          { term: 'Wait To Be Told', def: 'Raise risks early, with facts and a suggestion' },
          { term: 'Do The Work', def: 'Decide what the team should do first' }
        ], kp: [
          'You probably do some of these already. ELGP is about doing them every time.',
          'You don’t need the title to start. You can spot patterns from your own queue.'
        ] },
        { t: 'poll', id: 'p-stretch', q: 'Which ATL habit will be your biggest stretch?', opts: [
          { title: 'Asking Why', sub: 'Before I fix it', fb: 'Try this: when you see the same denial reason a third time, stop and ask one why before you fix it.' },
          { title: 'Prioritising', sub: 'By value and deadline', fb: 'Try this: before you open the first account tomorrow, look for the three with the closest filing deadlines.' },
          { title: 'Spotting Patterns', sub: 'Across many claims', fb: 'Try this: at the end of each day, write down the denial reason you saw most. By Friday, you’ll have a trend.' },
          { title: 'Speaking Up Early', sub: 'With facts and a suggestion', fb: 'Try this: use the 3-line flag you’ll learn in Part 3. It makes speaking up much easier.' }
        ] }
      ]
    ] },

    casefile: { title: 'Open The Case File', mins: 4, pages: [[
      { t: 'lede', html: 'Case #CX-0417: The Case Of The Disappearing Authorizations.' },
      { t: 'av', id: 'av-dm-case', kind: 'Case Briefing', title: 'Your Mission', mins: '1 min', lines: [
        { sp: 'meera', emo: 'warm', beat: 'You’re on the case', tag: 'warm, direct', text: 'Thanks for coming. You’ve been identified as a future Assistant Team Lead, so I’d like you to take this case.' },
        { sp: 'meera', emo: 'serious', beat: '6% to 11% in three weeks', tag: 'clear, serious', text: 'Client X is a multi-specialty physician group. In three weeks, their denials jumped from about six percent of claims to eleven. Cash collections are behind target, and most of the increase comes from one payer, Payer B.' },
        { sp: 'ravi', emo: 'neutral', beat: 'What we can prove', tag: 'helpful, matter of fact', text: 'I can add two things. The denial reason is always the same, authorization missing. And it started in week three.' },
        { sp: 'meera', emo: 'thoughtful', beat: 'Facts first', tag: 'thoughtful, encouraging', text: 'Good. Those are facts. What we don’t have yet is the cause.' },
        { sp: 'meera', emo: 'neutral', beat: 'Find it. Decide. Brief me.', tag: 'confident, friendly', text: 'So find it, decide what we fix and what we flag, and then brief me. And please, no guessing.' }
      ] },
      { t: 'h3', text: 'Evidence Board' },
      { t: 'cards', cols: 4, items: [
        { tone: 'cyan', kicker: 'Evidence A', title: 'The Reason', note: 'Every denial says “Authorization missing.”' },
        { tone: 'violet', kicker: 'Evidence B', title: 'The Timing', note: 'The denials started in week 3.' },
        { tone: 'amber', kicker: 'Evidence C', title: 'The Payer', note: 'Only Payer B is affected.' },
        { tone: 'pink', kicker: 'Evidence ?', title: 'To Be Discovered', note: 'You’ll find this one yourself.' }
      ] },
      { t: 'sim', id: 's-firstmove', title: 'Your First Move', intro: 'You have the evidence board and an hour before your next meeting.', steps: [
        { sit: 'A colleague says, “It’s the new hire in charge entry. It has to be.” What do you do?', opts: [
          { text: 'Ask the new hire’s supervisor to check their last ten claims for errors', fb: 'It sounds like checking, but you’re only testing one person. The evidence doesn’t point to a person yet.' },
          { text: 'Write it down as one possibility, and look for what changed in week 3', ok: true, fb: 'Good. You keep the idea without treating it as the answer, and you follow the evidence you have.' },
          { text: 'Set the idea aside, because blaming people is never the right approach', fb: 'A training gap can be a real cause. Don’t blame, but don’t ignore a possibility either.' }
        ] },
        { sit: 'Which question will move the case forward fastest?', opts: [
          { text: '“What changed for Payer B claims at the start of week 3?”', ok: true, fb: 'Yes. When a problem has a clear start date, look for what changed on that date.' },
          { text: '“How many Payer B claims has each person had denied so far?”', fb: 'That tells you who received the denials, not what created them.' },
          { text: '“How long will Payer B take to reprocess the denied claims?”', fb: 'Useful for collections later. It doesn’t help you find the cause.' }
        ] }
      ], kp: [
        'A clear start date is one of the best clues you can have.',
        'Keep every theory, including your own, on the “possible” list until the facts support it.',
        'Facts first, then causes, then fixes.'
      ] }
    ]] },

    whys: { title: 'The 5 Whys', mins: 10, pages: [
      [
        { t: 'lede', html: 'Keep asking “why?” until you reach something you can fix.' },
        { t: 'av', id: 'av-dm-whys', kind: 'Explainer', title: 'The 5 Whys In Action', mins: '1 min', lines: [
          { sp: 'narrator', emo: 'neutral', beat: 'One question, repeated', tag: 'clear, friendly', text: 'The 5 Whys is a simple tool. You start with a problem and keep asking why, until you reach something you can fix. Here’s a different problem to practise on. Payments are being posted two days late.' },
          { sp: 'meera', emo: 'curious', beat: 'Why 1', tag: 'curious', text: 'Why are payments posted late?' },
          { sp: 'ravi', emo: 'neutral', tag: 'matter of fact', beat: 'Late files', text: 'The posting team gets the payment files late.' },
          { sp: 'meera', emo: 'curious', beat: 'Why 2', tag: 'curious', text: 'Why do they get them late?' },
          { sp: 'ravi', emo: 'neutral', tag: 'matter of fact', beat: 'After the cut-off', text: 'The files arrive after the nine o’clock cut-off, so they wait for the next day’s run.' },
          { sp: 'meera', emo: 'curious', beat: 'Why 3', tag: 'interested', text: 'Why after the cut-off?' },
          { sp: 'ravi', emo: 'thoughtful', tag: 'thinking it through', beat: 'The download time', text: 'The download runs at nine thirty. It used to run at eight thirty.' },
          { sp: 'meera', emo: 'curious', beat: 'Why 4', tag: 'leaning in', text: 'And why did that change?' },
          { sp: 'ravi', emo: 'excited', tag: 'realizing', beat: 'The US time change', text: 'The US clocks changed, and nobody updated the schedule.' },
          { sp: 'meera', emo: 'warm', beat: 'Root cause found', tag: 'pleased', text: 'There it is. We update the schedule, and posting is on time again.' },
          { sp: 'narrator', emo: 'thoughtful', beat: 'Four whys were enough', tag: 'warm, thoughtful', text: 'It took four whys, not five. The number isn’t the rule. Stop when you reach a process you can fix, and don’t stop at a person to blame.' }
        ], ask: { q: 'Suppose they had stopped at “the posting team gets the files late.” What would probably have happened?', opts: [
          { text: 'The team would be told to work faster, and posting would still be late', ok: true, fb: 'Yes. Stopping early usually means pushing people, while the real cause stays where it is.' },
          { text: 'The team would find the download time anyway, but a few days later', fb: 'Perhaps, but only if someone asked why again. Once a fix is chosen, most people stop looking.' },
          { text: 'The delay would drop to one day, because half the cause was found', fb: 'A late file is a symptom of the schedule. Knowing about it doesn’t make the file arrive earlier.' }
        ] } },
        { t: 'h3', text: 'How It Looks On Paper' },
        { t: 'stairs', items: [
          { tag: 'Problem', tone: 'pink', text: 'Payments are posted two days late.' },
          { tag: 'Why 1', tone: 'cyan', text: 'The posting team gets the payment files late.' },
          { tag: 'Why 2', tone: 'teal', text: 'The files arrive after the 9:00 AM cut-off.' },
          { tag: 'Why 3', tone: 'violet', text: 'The download runs at 9:30 AM, not 8:30 AM.' },
          { tag: 'Why 4', tone: 'amber', text: 'It wasn’t updated after the US time change.' },
          { tag: 'Fix', tone: 'green', text: 'Update the download schedule. Posting is on time again.' }
        ] },
        { t: 'cards', cols: 3, items: [
          { tone: 'cyan', kicker: 'Rule 1', title: 'Use Facts, Not Guesses', note: 'If you can’t show it, go and check it.' },
          { tone: 'green', kicker: 'Rule 2', title: 'Stop At Something You Can Fix', note: 'It’s often four or five whys, but it can be fewer or more.' },
          { tone: 'violet', kicker: 'Rule 3', title: 'Look For A Process', note: 'Not a person to blame.' }
        ] }
      ],
      [
        { t: 'h3', text: 'Back To The Case' },
        { t: 'p', html: 'You asked around and collected four evidence cards. Read them first. You’ll need all four.' },
        { t: 'cards', cols: 4, items: [
          { tone: 'cyan', kicker: 'Card 1', note: 'Payer B is denying with the reason “Authorization missing.”' },
          { tone: 'green', kicker: 'Card 2', note: 'The authorization field on the claim is blank.' },
          { tone: 'violet', kicker: 'Card 3', note: 'Charge entry says the field is already empty when they receive it.' },
          { tone: 'amber', kicker: 'Card 4', note: 'Client X went live on a new scheduling system at the start of week 3.' }
        ] },
        { t: 'seq', id: 'q-whys', title: 'Run The 5 Whys', inst: 'Start with the problem: “Payer B denials have doubled in three weeks.” Select the answers in order, from the first why to the root cause.', items: [
          { text: 'Payer B is denying the claims for missing authorization.' },
          { text: 'The authorization number isn’t on the claim.' },
          { text: 'The field is already empty when the claim reaches charge entry.' },
          { text: 'The number isn’t coming across from the client’s new scheduling system.' },
          { text: 'The link between the systems wasn’t set up to pass it when the client went live in week 3.' }
        ], kp: [
          'The root cause is an interface mapping gap: two systems that don’t pass one field between them.',
          'Each answer came from an evidence card. The last one needs confirming with the client.',
          'Notice that the chain ends at a system, not at Ravi, charge entry or the front desk.'
        ] }
      ],
      [
        { t: 'hunt', id: 'h-chain', title: 'Which Whys Break The Rules?', inst: 'Another team ran the 5 Whys on a different problem. Select every answer that is a guess, blames a person or doesn’t explain the line above it.', countWord: 'weak answers found', lines: [
          { label: 'Problem', text: 'Appeals are going out after the payer’s deadline.', miss: 'This one is fine. It’s a clear problem to start from.' },
          { label: 'Why 1', text: 'They wait an average of six days for a supervisor’s sign-off.', miss: 'This one is fine. It’s a fact with a number, and it explains the delay.' },
          { label: 'Why 2', text: 'The supervisor probably forgets to check the sign-off folder.', flaw: '“Probably” means it’s a guess. Ask, or check when the folder was last opened.' },
          { label: 'Why 2', text: 'Only one supervisor can sign off, and she covers two teams.', miss: 'This one is fine. You can check it, and it explains the wait.' },
          { label: 'Why 3', text: 'The supervisor needs to manage her time better.', flaw: 'It blames a person. Ask what in the process makes one person the only route.' },
          { label: 'Why 3', text: 'The sign-off rule was never updated when the second team was added.', miss: 'This one is fine. It’s a process gap, and you can fix it.' },
          { label: 'Why 4', text: 'The payer has a lot of complicated rules.', flaw: 'It may be true, but it doesn’t explain why the sign-off rule wasn’t updated.' }
        ], kp: [
          'Test each answer: can I show it, and does it explain the line above?',
          'Words like “probably,” “should” and “needs to” are warning signs.',
          'When you land on a person, ask one more why about the process around them.'
        ] },
        { t: 'callout', tone: 'tip', html: '<strong>Check your chain backwards.</strong> Read it from the bottom up and say “so” between each line. If a line doesn’t follow, that’s where the gap is.' }
      ]
    ] },

    fishbone: { title: 'The Fishbone Diagram', mins: 11, pages: [
      [
        { t: 'lede', html: 'The 5 Whys gave you one strong lead. What if there’s more than one cause?' },
        { t: 'av', id: 'av-dm-fish', board: true, kind: 'Whiteboard Explainer', title: 'See Every Possible Cause', mins: '1 min', lines: [
          { sp: 'narrator', emo: 'neutral', beat: 'One path, or every path', tag: 'clear, friendly', text: 'The 5 Whys follows one path, all the way down. But a problem can have more than one cause. That’s when you draw a fishbone.' },
          { sp: 'narrator', emo: 'neutral', beat: 'Ishikawa diagram', tag: 'informative, warm', text: 'It was created by Kaoru Ishikawa, a Japanese quality expert, so you may also hear it called an Ishikawa diagram.' },
          { sp: 'narrator', emo: 'neutral', beat: 'Head and bones', tag: 'steady, explaining', text: 'The problem goes in the head. Each bone is a category where causes can hide. In our work, six categories cover most of it. People, Process, Systems, Payer, Client and Data.' },
          { sp: 'ravi', emo: 'neutral', beat: '“I’d start with People.”', tag: 'casual, confident', text: 'I’d start with People. Someone’s probably making mistakes.' },
          { sp: 'meera', emo: 'warm', beat: 'Fill every bone first', tag: 'friendly, knowing', text: 'Most of us would. But it’s more often the process or the system. That’s why we fill in every bone before we choose one.' },
          { sp: 'ravi', emo: 'thoughtful', beat: 'Beyond the first idea', tag: 'understanding', text: 'So it stops us from fixing the first thing we think of.' },
          { sp: 'meera', emo: 'neutral', beat: 'Vote, then check', tag: 'confident', text: 'Exactly. Then we vote on the most likely cause, and we check it with data before we fix anything.' }
        ], ask: { q: 'What does the vote at the end of a fishbone give you?', opts: [
          { text: 'The root cause, because the whole team has now agreed on it', fb: 'Agreement isn’t proof. A whole team can be confident and still be wrong.' },
          { text: 'A shortlist of owners, because each bone belongs to one team', fb: 'Bones are categories of causes, not departments. Owners come later, once you know the cause.' },
          { text: 'The cause to check first, because you still need the data', ok: true, fb: 'Yes. The vote tells you where to look first. The data tells you whether you’re right.' }
        ] } },
        { t: 'h3', text: 'Anatomy Of A Fishbone' },
        { t: 'fish', head: 'The Problem', bones: [
          { title: 'People', tone: 'cyan', items: ['Skills, training', 'Workload, leave'] },
          { title: 'Process', tone: 'teal', items: ['Steps, hand-offs', 'Cut-offs, rules'] },
          { title: 'Systems', tone: 'violet', items: ['Software, interfaces', 'Downloads, access'] },
          { title: 'Payer', tone: 'amber', items: ['Rule changes', 'Portal issues'] },
          { title: 'Client', tone: 'pink', items: ['Client changes', 'Missing information'] },
          { title: 'Data', tone: 'green', items: ['Accuracy', 'Missing fields'] }
        ] },
        { t: 'p', html: '<strong>How to read it:</strong> start at the head, then ask of each bone, “What in this category could be causing this?”' }
      ],
      [
        { t: 'h3', text: 'Worked Example: Why Is Posting Two Days Late?' },
        { t: 'fish', head: 'Posting Is 2 Days Late', bones: [
          { title: 'People', tone: 'cyan', items: ['2 people on leave', 'New joiner learning'] },
          { title: 'Process', tone: 'teal', items: ['Cut-off not clear', 'Manual reconciliation'] },
          { title: 'Systems', tone: 'violet', items: ['★ Late ERA download', 'Auto-post rules failing'] },
          { title: 'Payer', tone: 'amber', items: ['ERA files delayed', 'File format changed'] },
          { title: 'Client', tone: 'pink', items: ['Bank deposits shared late'] },
          { title: 'Data', tone: 'green', items: ['Unmatched payments', 'Missing check numbers'] }
        ] },
        { t: 'callout', tone: 'tip', html: '<strong>★ Voted most likely: the ERA download time.</strong> The team then checked when the files arrived each day before changing anything. If they’d looked only at People, they would have pushed the team harder and posting would still be late.' },
        { t: 'buckets', id: 'b-bones', title: 'Build The Fishbone For Payer B', inst: 'These are all possible causes of the denial spike. Put each one on the right bone. Drag it, or select it and then select a box.', buckets: [
          { id: 'pe', title: 'People', sub: 'Skills, workload', tone: 'cyan' }, { id: 'pr', title: 'Process', sub: 'Steps, checks', tone: 'green' },
          { id: 'sy', title: 'Systems', sub: 'Software, interfaces', tone: 'violet' }, { id: 'pa', title: 'Payer', sub: 'Rules, portal', tone: 'amber' },
          { id: 'cl', title: 'Client', sub: 'How they work', tone: 'pink' }, { id: 'da', title: 'Data', sub: 'Accuracy, fields', tone: 'cyan' }
        ], chips: [
          { text: 'A new hire in charge entry may not know the authorization field is required', b: 'pe', why: 'This is about someone’s training.' },
          { text: 'Nobody checks for a blank authorization field before claims go out', b: 'pr', why: 'A step is missing from how the work is done.' },
          { text: 'The new scheduling system isn’t passing authorization numbers to the claim', b: 'sy', why: 'This is about one system connecting to another.' },
          { text: 'Payer B may have tightened its authorization rules', b: 'pa', why: 'This would be a change on the payer’s side.' },
          { text: 'The front desk may not be requesting authorizations at booking', b: 'cl', why: 'This happens at the client, before the claim reaches us.' },
          { text: 'Patient IDs don’t match, so the authorization can’t be linked', b: 'da', why: 'The information itself is wrong.' }
        ], kp: [
          'A cause can sometimes fit two bones. The right bone matters less than getting it on the diagram.',
          'Words like “may” are fine here. A fishbone collects possibilities, and you check them afterwards.',
          'You now have six possible causes, not one favourite.'
        ] }
      ],
      [
        { t: 'h3', text: 'Add Your Own' },
        { t: 'reflect', id: 'r-bones', label: 'What Else Could Be Causing The Payer B Denials? Add Two Ideas, And Name The Bone For Each', rows: 4, hint: 'Think of something you’ve seen in your own queue.', model: 'Some answers from other investigators. People: the team wasn’t told about the client’s new system. Process: there’s no hand-off when a client changes software. Payer: the Payer B portal shows authorizations late. Data: the authorization was entered in a notes field.' },
        { t: 'sim', id: 's-check', title: 'From Vote To Proof', intro: 'The team votes. “The new scheduling system isn’t passing authorization numbers” comes first. “A new hire in charge entry” comes second.', steps: [
          { sit: 'How do you check the top cause?', opts: [
            { text: 'Ask charge entry whether they think the new system is the problem', fb: 'That’s another opinion. You need something you can count or compare.' },
            { text: 'Compare the authorization field on claims from before and after week 3', ok: true, fb: 'Yes. If it was filled before the go-live and blank after it, the data supports your cause.' },
            { text: 'Ask the client to fix the interface, then see if the denials go down', fb: 'You’d be asking the client to spend time on a theory. Check first. It takes minutes.' }
          ] },
          { sit: 'The data agrees. Before week 3, the field was filled in. Since then, it’s blank on Payer B claims. What about the new hire?', opts: [
            { text: 'Drop it from the list, because the main cause has now been confirmed', fb: 'A main cause doesn’t rule out a second one. A quick check will tell you.' },
            { text: 'Arrange a refresher for the new hire, because it can’t do any harm', fb: 'It uses time on something you haven’t checked, and it tells the new hire they’re at fault.' },
            { text: 'Compare the new hire’s claims with the team’s, to see if they differ', ok: true, fb: 'Right. If the blank rate is the same for everyone, the new hire isn’t a cause.' }
          ] },
          { sit: 'The blank rate is the same for everyone. So why did so many blank claims get as far as Payer B?', opts: [
            { text: 'There was no check for blank authorization fields before submission', ok: true, fb: 'Well spotted. The interface created the problem, and the missing check let it through. You need to fix both.' },
            { text: 'Payer B was slow to deny them, so nobody noticed until week 3', fb: 'The denials began in week 3 because that’s when the system changed, not because of slow responses.' },
            { text: 'Charge entry should have noticed that the field was blank sooner', fb: 'That’s blaming a team for a check nobody had asked them to do. Look for the process gap.' }
          ] }
        ], kp: [
          'Vote, then check with data, then fix.',
          'Keep asking about the second cause. Here it was a missing pre-submission check.',
          'Use the 5 Whys to go deep on one path. Use the fishbone to see every path.'
        ] }
      ]
    ] },

    fixflag: { title: 'Fix It Or Flag It?', mins: 9, pages: [
      [
        { t: 'lede', html: 'Escalating isn’t failing. Escalating late is.' },
        { t: 'buckets', id: 'b-fix', title: 'Fix It Or Flag It?', inst: 'Eight situations from a normal week. Would you fix it yourself or flag it to your Team Lead? Drag it, or select it and then select a box.', buckets: [
          { id: 'f', title: 'Fix It', sub: 'It’s mine to solve', tone: 'green' }, { id: 'e', title: 'Flag It', sub: 'Raise it with my Team Lead', tone: 'amber' }
        ], chips: [
          { text: 'A claim is denied for a typo in the patient’s date of birth that you can correct.', b: 'f', why: 'It’s a one-off, and it’s within your role.' },
          { text: 'The same denial reason has appeared on 30+ claims this week.', b: 'e', why: 'It’s a pattern. Fixing them one by one hides it.' },
          { text: 'An adjustment you need is above your approved write-off limit.', b: 'e', why: 'It’s beyond your authority, even if you’re sure it’s right.' },
          { text: 'A claim shows “pending” on the payer portal, and follow-up is due.', b: 'f', why: 'This is your standard process.' },
          { text: 'The client asks you directly to change how a process works.', b: 'e', why: 'Process changes need your Team Lead’s agreement.' },
          { text: 'A duplicate denial, with a clear corrected-claim process.', b: 'f', why: 'You know the steps, and it’s yours to do.' },
          { text: 'Timely filing is in 2 days, and you’re missing information from the client.', b: 'e', why: 'You can’t save this deadline alone. Flag it now.' },
          { text: 'You think patient information may have been sent to the wrong place.', b: 'e', why: 'It’s a possible PHI issue. Escalate immediately, even if you’re not sure.' }
        ], kp: [
          'Fix one-offs that are within your role and your limits.',
          'Two of these can’t wait for the end of the day: the 2-day deadline and the possible PHI issue.',
          'You don’t need to be certain before you raise a compliance concern.'
        ] },
        { t: 'h3', text: 'Flag It When It’s...' },
        { t: 'cards', cols: 5, items: [
          { tone: 'cyan', kicker: 'A Pattern', note: 'Not a one-off.' },
          { tone: 'violet', kicker: 'Beyond Your Authority', note: 'A limit or approval you don’t have.' },
          { tone: 'amber', kicker: 'A Deadline Risk', note: 'One you can’t save alone.' },
          { tone: 'green', kicker: 'A Client Request', note: 'They’re asking for a change.' },
          { tone: 'pink', kicker: 'A Compliance Concern', note: 'Including possible PHI issues.' }
        ] }
      ],
      [
        { t: 'h3', text: 'The 3-Line Flag' },
        { t: 'cards', cols: 3, items: [
          { tone: 'cyan', kicker: 'Line 1', title: 'What I See', note: 'The facts, with a number.' },
          { tone: 'amber', kicker: 'Line 2', title: 'Why It Matters', note: 'The money, deadline or client at risk.' },
          { tone: 'green', kicker: 'Line 3', title: 'What I Suggest', note: 'A next step your Team Lead can say yes to.' }
        ] },
        { t: 'av', id: 'av-dm-flag', kind: 'Before And After', title: 'Same Problem, Two Flags', mins: '1 min', lines: [
          { sp: 'narrator', emo: 'neutral', beat: 'Take one', tag: 'light, curious', text: 'Ravi has spotted the pattern. Here’s his first try at telling Meera.' },
          { sp: 'ravi', emo: 'serious', beat: 'Worry, but no facts', tag: 'rushed, frustrated', text: 'Meera, Payer B is a mess again. We’re getting so many denials. I don’t know what they’re doing.' },
          { sp: 'meera', emo: 'curious', beat: '“How many?”', tag: 'patient, puzzled', text: 'Okay. How many? And what do you need from me?' },
          { sp: 'narrator', emo: 'thoughtful', beat: 'Take two', tag: 'thoughtfully', text: 'Meera has to investigate before she can help. Now the same problem, in three lines.' },
          { sp: 'ravi', emo: 'neutral', beat: 'What I See', tag: 'calm, clear', text: 'Thirty Payer B claims this week are denied for missing authorization.' },
          { sp: 'ravi', emo: 'serious', beat: 'Why It Matters', tag: 'serious, steady', text: 'Forty thousand dollars is at risk, and twelve claims hit timely filing next week.' },
          { sp: 'ravi', emo: 'neutral', beat: 'What I Suggest', tag: 'confident', text: 'Can we check with the client whether their new system is sending authorizations?' },
          { sp: 'meera', emo: 'warm', beat: 'Ready to act', tag: 'relieved, warm', text: 'That’s everything I need. I’ll call the client this morning.' }
        ], ask: { q: 'What changed between the two flags?', opts: [
          { text: 'Ravi sounded calmer, so Meera could see that he was in control', fb: 'His tone helped, but calm words without facts would still leave Meera asking, “How many?”' },
          { text: 'Ravi gave the facts, the risk and a next step she could act on', ok: true, fb: 'Yes. Meera could decide straight away, without investigating first.' },
          { text: 'Ravi had solved the problem, so Meera only needed to approve it', fb: 'It isn’t solved yet. He raised it early, with a suggestion. That’s what a good flag does.' }
        ] } }
      ],
      [
        { t: 'match', id: 'm-flag', title: 'Build A 3-Line Flag', inst: 'A client contact has asked you to stop sending appeals under $200. Match each line of the flag to the right words.', pairs: [
          { term: 'What I See', def: '“The client asked me today to stop appealing denials under $200.”' },
          { term: 'Why It Matters', def: '“That’s about 60 claims a month, and it isn’t in our agreed process.”' },
          { term: 'What I Suggest', def: '“Can you confirm it with the client? I’ll keep appealing until I hear from you.”' }
        ], kp: [
          'The suggestion also says what happens in the meantime.',
          'You don’t need the perfect answer. A sensible next step is enough.'
        ] },
        { t: 'reflect', id: 'r-flag', req: true, label: 'Your Turn: Write A 3-Line Flag', rows: 5, hint: 'Use this situation: timely filing is in 2 days on a $3,200 claim, and the client hasn’t sent the medical records you asked for on Monday. Save your answer to see a model and continue.', model: 'What I see: “I’m still missing medical records for one Client X claim. I asked for them on Monday.” Why it matters: “It’s worth $3,200, and timely filing is in 2 days.” What I suggest: “Can you call your contact at the client this morning? If the records arrive by tomorrow noon, I can file on time.” Check yours: is there a number, a deadline and a clear ask?' }
      ]
    ] },

    capstone: { title: 'ATL For A Day', mins: 12, pages: [
      [
        { t: 'lede', html: 'Your ATL is out today. You’re covering.' },
        { t: 'av', id: 'av-dm-cap', kind: 'Voice Message', title: 'A Message From Meera', mins: '30 sec', lines: [
          { sp: 'meera', emo: 'warm', beat: 'You’re covering today', tag: 'friendly, brisk', text: 'Good morning! Your Assistant Team Lead is out today, so you’re covering.' },
          { sp: 'meera', emo: 'neutral', beat: 'Ten accounts', tag: 'clear, practical', text: 'There are ten Client X accounts on the list, and the team can’t work them all at once. Decide what we do first, and look for the pattern.' },
          { sp: 'meera', emo: 'warm', beat: 'Three lines, please', tag: 'warm, trusting', text: 'Then send me a three-line flag. I’m in meetings until noon, so make it easy for me to act on. You’ve got this.' }
        ] },
        { t: 'h3', text: 'Today’s Ten Accounts' },
        { t: 'p', html: 'Client X denial queue. This is training data.' },
        { t: 'table', head: ['Account', 'Payer', 'Balance', 'Days Left To File', 'Denial Reason'], cols: '.8fr .8fr .8fr 1fr 1.8fr', rows: [
          ['1', 'Payer B', '$2,900', '9', 'Authorization missing'],
          ['2', 'Payer A', '$6,100', '45', 'Missing documentation'],
          ['3', 'Payer B', '$9,400', '5', 'Authorization missing'],
          ['4', 'Payer C', '$85', '70', 'Patient responsibility'],
          ['5', 'Payer A', '$11,200', '60', 'Medical necessity'],
          ['6', 'Payer C', '$140', '55', 'Duplicate claim'],
          ['7', 'Payer B', '$7,850', '8', 'Authorization missing'],
          ['8', 'Payer A', '$220', '80', 'Coordination of benefits'],
          ['9', 'Payer C', '$310', '3', 'Coding error (modifier)'],
          ['10', 'Payer B', '$640', '50', 'Authorization missing']
        ] },
        { t: 'buckets', id: 'b-grid', title: 'Rank The Queue', inst: 'Put each account in the priority grid. For this exercise, a high balance is $5,000 or more, and a close deadline is 10 days or fewer.', buckets: [
          { id: '1', title: '1 · Do First', sub: 'High balance, deadline close', tone: 'pink' }, { id: '2', title: '2 · Do Next', sub: 'Low balance, deadline close', tone: 'amber' },
          { id: '3', title: '3 · Plan', sub: 'High balance, deadline far', tone: 'cyan' }, { id: '4', title: '4 · Batch', sub: 'Low balance, deadline far', tone: 'green' }
        ], chips: [
          { text: 'Account 1: $2,900, 9 days', b: '2', why: 'The deadline is close, but the balance is under $5,000.' },
          { text: 'Account 2: $6,100, 45 days', b: '3', why: 'High balance, with time to plan.' },
          { text: 'Account 3: $9,400, 5 days', b: '1', why: 'High balance and only 5 days left.' },
          { text: 'Account 4: $85, 70 days', b: '4', why: 'Low balance and plenty of time.' },
          { text: 'Account 5: $11,200, 60 days', b: '3', why: 'It’s the biggest balance, but it has 60 days. Schedule it.' },
          { text: 'Account 6: $140, 55 days', b: '4', why: 'Low balance and plenty of time.' },
          { text: 'Account 7: $7,850, 8 days', b: '1', why: 'High balance and only 8 days left.' },
          { text: 'Account 8: $220, 80 days', b: '4', why: 'Low balance and plenty of time.' },
          { text: 'Account 9: $310, 3 days', b: '2', why: 'It’s the closest deadline, but the balance is low.' },
          { text: 'Account 10: $640, 50 days', b: '4', why: 'On its own, it’s low balance with plenty of time. Keep an eye on it, though.' }
        ], kp: [
          'The biggest balance, account 5, isn’t first. It has 60 days.',
          'The closest deadline, account 9, isn’t first either. Losing $9,400 hurts more than losing $310.',
          '“Do Next” still means today. Accounts 9 and 1 have 3 and 9 days left.'
        ] }
      ],
      [
        { t: 'hunt', id: 'h-pattern', title: 'Spot The Pattern', inst: 'Select every account that shares the same root cause.', countWord: 'accounts found', lines: [
          { label: '1', text: 'Payer B · $2,900 · 9 days · Authorization missing', flaw: 'Payer B, authorization missing. Same cause as the case.' },
          { label: '2', text: 'Payer A · $6,100 · 45 days · Missing documentation', miss: 'Something is missing here too, but it’s a different payer and a different reason.' },
          { label: '3', text: 'Payer B · $9,400 · 5 days · Authorization missing', flaw: 'The most urgent account of all is part of the pattern.' },
          { label: '4', text: 'Payer C · $85 · 70 days · Patient responsibility', miss: 'This is a separate, one-off reason.' },
          { label: '5', text: 'Payer A · $11,200 · 60 days · Medical necessity', miss: 'It’s a high balance, but a clinical question and a different payer.' },
          { label: '6', text: 'Payer C · $140 · 55 days · Duplicate claim', miss: 'This one has its own standard fix.' },
          { label: '7', text: 'Payer B · $7,850 · 8 days · Authorization missing', flaw: 'Same payer, same reason, close deadline.' },
          { label: '8', text: 'Payer A · $220 · 80 days · Coordination of benefits', miss: 'This is a separate, one-off reason.' },
          { label: '9', text: 'Payer C · $310 · 3 days · Coding error (modifier)', miss: 'It’s urgent, but it isn’t part of this pattern.' },
          { label: '10', text: 'Payer B · $640 · 50 days · Authorization missing', flaw: 'Easy to miss, because it was in Batch. It has the same cause, so it belongs in the flag.' }
        ], kp: [
          'Accounts 1, 3, 7 and 10 total $20,790. Three of them reach their filing limit within 9 days.',
          'Priority tells you what to work first. The pattern tells you what to fix for good.',
          'You need both views, because account 10 looked unimportant on the grid.'
        ] },
        { t: 'sim', id: 's-top5', title: 'Fix Or Flag Your Top Five', intro: 'Your top five are accounts 3, 7, 9, 1 and 5. Meera is in meetings until noon.', steps: [
          { sit: 'Accounts 3, 7 and 1 are Payer B, authorization missing, with 5 to 9 days left.', opts: [
            { text: 'Flag the pattern today, and have the team chase these three authorizations now', ok: true, fb: 'Yes. You protect the three deadlines and raise the cause at the same time.' },
            { text: 'Fix all three today, and mention the pattern to Meera once they’re resubmitted', fb: 'The deadlines are safe, but the cause waits. More of these will be created while you work.' },
            { text: 'Flag the pattern today, and hold these three until the client’s interface is fixed', fb: 'The fix could take longer than 5 days, and account 3 would miss its filing limit.' }
          ] },
          { sit: 'Account 9 is a coding error on the modifier: $310, with 3 days left.', opts: [
            { text: 'Flag it to Meera, because it has the closest deadline of all ten accounts', fb: 'A close deadline is only a reason to flag if you can’t meet it. This has a standard correction.' },
            { text: 'Move it to the end of the list, because $310 is a small amount to lose', fb: 'It’s a small amount, but it’s a quick fix. After 3 days, it’s gone.' },
            { text: 'Fix it today through the corrected-claim process, because it’s a one-off', ok: true, fb: 'Right. It’s a one-off with a clear process, and you can do it in time.' }
          ] },
          { sit: 'Account 5 is a medical necessity denial: $11,200, with 60 days left.', opts: [
            { text: 'Start it this morning, because it’s the highest balance in the queue', fb: 'It would take time away from accounts with 3 to 9 days left. This one can wait safely.' },
            { text: 'Assign it with a date this week, so the appeal is prepared properly', ok: true, fb: 'Good. It’s planned, it has an owner and a date, and it won’t be forgotten.' },
            { text: 'Leave it in the queue, and look at it again when its deadline is close', fb: 'Medical necessity appeals need records and time. “Later” without a date is how these become urgent.' }
          ] }
        ], kp: [
          'Protect the deadline and raise the cause. It isn’t one or the other.',
          '“Plan” means an owner and a date, not “later.”',
          'Urgent doesn’t always mean escalate. Ask whether you can solve it in time.'
        ] }
      ],
      [
        { t: 'h3', text: 'Brief Your Team Lead' },
        { t: 'assignment', tag: 'Your Turn', title: 'Write The Flag', html: 'Meera has two minutes between meetings. Tell her about the pattern in <strong>three lines</strong>: what you see, why it matters and what you suggest.<br><br>Your facts: accounts <strong>1, 3, 7 and 10</strong>. Total <strong>$20,790</strong>. Three reach their filing limit <strong>within 9 days</strong>. Client X changed its scheduling system in <strong>week 3</strong>.' },
        { t: 'reflect', id: 'r-cap', req: true, label: 'My 3-Line Flag To Meera', rows: 6, hint: 'Save your answer to see a model and continue.', model: 'What I see: “Four of today’s ten accounts are Payer B denials for missing authorization.” Why it matters: “$20,790 is at risk, and three of them reach their filing limit within 9 days.” What I suggest: “Can we ask the client whether their new system is sending authorizations, and add a check for blank fields before we submit? The team is already chasing the three urgent ones.”' },
        { t: 'callout', tone: 'tip', html: '<strong>Compare it with yours.</strong> Could Meera say yes to your third line without asking a question first? If she could, it’s ready to send.' }
      ]
    ] },

    closed: { title: 'Case Closed And Commitment', mins: 5, pages: [
      [
        { t: 'av', id: 'av-dm-closed', kind: 'Case Closed', title: 'The Disappearing Authorizations', mins: '1 min', lines: [
          { sp: 'narrator', emo: 'warm', beat: 'Case closed', tag: 'warm, satisfied', text: 'Case closed. Let’s look at what you found.' },
          { sp: 'ravi', emo: 'neutral', beat: 'The Cause', tag: 'clear, confident', text: 'Client X moved to a new scheduling system in week three. Since then, authorization numbers haven’t been reaching the Payer B claims.' },
          { sp: 'meera', emo: 'neutral', beat: 'The Fix', tag: 'assured', text: 'We’re working with the client to fix the interface. And from today, we check for a blank authorization field before any claim goes out.' },
          { sp: 'karen', emo: 'warm', beat: '“You brought me the cause.”', tag: 'relieved, professional', text: 'Thank you for bringing me the cause, and not just the numbers. When will I see a difference?' },
          { sp: 'meera', emo: 'warm', beat: 'A date she can count on', tag: 'warm, reliable', text: 'I’ll send you the denial numbers every Friday until we’re back to normal.' },
          { sp: 'ravi', emo: 'thoughtful', beat: 'One why changed it', tag: 'reflective, smiling', text: 'And I could have spent all month fixing those one by one.' },
          { sp: 'narrator', emo: 'warm', beat: 'Find It. Fix It. Flag It.', tag: 'warm, encouraging', text: 'Find the pattern. Fix the cause, not the symptom. And flag it early. That’s how an Assistant Team Lead thinks.' }
        ] },
        { t: 'cards', cols: 4, items: [
          { tone: 'cyan', kicker: 'The Cause', note: 'Client X’s new scheduling system wasn’t passing authorization numbers to Payer B claims.' },
          { tone: 'green', kicker: 'The Fix', note: 'Work with the client on the interface, and add a pre-submission check for blank fields.' },
          { tone: 'amber', kicker: 'The Flag', note: 'Raise the pattern the same day, with facts, value at risk and a suggestion.' },
          { tone: 'violet', kicker: 'The Lesson', note: 'Find the pattern. Fix the cause. Flag early.' }
        ] },
        { t: 'h3', text: 'Your Toolkit' },
        { t: 'takeaways', items: [
          { title: 'Symptom Or Cause:', text: 'A symptom says something is wrong. A cause says why.' },
          { title: '5 Whys:', text: 'Follow one path deep. Use facts, and stop at something you can fix.' },
          { title: 'Fishbone:', text: 'See every path. People, Process, Systems, Payer, Client, Data. Vote, then check.' },
          { title: 'Fix Or Flag:', text: 'Flag patterns, limits, deadlines, client requests and compliance concerns.' },
          { title: '3-Line Flag:', text: 'What I see, why it matters, what I suggest.' },
          { title: 'Priority Grid:', text: 'High balance and close deadline first. Then low balance, close deadline.' }
        ] }
      ],
      [
        { t: 'h3', text: 'My Commitment' },
        { t: 'p', html: 'Today gave you the tools. Your on-the-job assignment, <strong>DI-01: Own The Denial Triage Queue For One Payer</strong>, is where you’ll use them. Your mentor will coach you along the way.' },
        { t: 'reflect', id: 'r-commit', req: true, label: 'This Week, I Will...', rows: 6, hint: '1. The recurring problem I’ll take through the 5 Whys.  2. The pattern I’ll flag using the 3-line flag.  3. My payer for DI-01.  4. What I’ll discuss with my mentor. Your commitment is included in your results file.' },
        { t: 'callout', tone: 'key', html: '<strong>Start small.</strong> One problem, one honest “why?”, and one early flag this week.' },
        { t: 'p', html: 'Next in ELGP: Effective Client Communication.' }
      ]
    ] },

    final: { title: 'Knowledge Check', mins: 7, pages: [[
      { t: 'p', html: '10 questions, based on situations you’ll meet at work. You need <strong>80% to pass</strong> and you have <strong>2 attempts</strong>. Several answers may sound sensible, so choose the <strong>best</strong> one.' },
      { t: 'quiz' }
    ]] },

    results: { title: 'Your Results', mins: 1, pages: [[ { t: 'results' } ]] }
  },

  // o = options, a = position of the correct one (0 to 3), w = feedback for each option, fb = why the correct answer is right
  quiz: [
    { q: 'Your appeals are running late. Which statement describes a root cause, not a symptom?', a: 1,
      o: ['“Appeals are taking twice as long as they did last quarter.”', '“Appeals wait for a sign-off step that has no backup person.”', '“The appeals team isn’t working as quickly as it should be.”', '“The client has complained about our appeal response times.”'],
      w: ['This measures the problem. It doesn’t say what is making appeals slower.', '', 'This sounds like a cause, but it’s an assumption about people. Ask what is slowing them down.', 'The complaint is a result of the delay, not the reason for it.'],
      fb: 'It names a gap in the process, so you know what to change.' },
    { q: 'Claims are going out with the wrong modifier. Why? The coder used an old guide. Why? The new guide was never posted. Why? Nobody is responsible for posting payer updates. Which action fixes the root cause?', a: 0,
      o: ['Name an owner for posting payer updates as they arrive', 'Post the latest guide to the shared drive before the day ends', 'Ask the coder to check the guide’s date before using it', 'Correct the affected claims and track the modifier errors'],
      w: ['', 'This helps today. The next payer update would be missed in the same way.', 'This puts the responsibility on one person. The guide would still be out of date.', 'The claims need correcting, but new ones would keep going out wrong.'],
      fb: 'The chain ends at a missing owner. Fix that and the next update won’t be missed.' },
    { q: 'You’re running a 5 Whys and ask, “Why is the authorization field blank?” Which answer follows the rules?', a: 3,
      o: ['“Charge entry is probably skipping it when the queue is busy.”', '“Charge entry needs to be more careful with required fields.”', '“Charge entry has had three new people join since last month.”', '“Charge entry receives the claim with the field already empty.”'],
      w: ['“Probably” makes it a guess. You’d need to check before building on it.', 'This says what people should do. It doesn’t explain why the field is blank.', 'It may be a fact, but it doesn’t show that the new people caused the blanks.', ''],
      fb: 'It’s a fact you can check, and it explains the line above. It also points you to the next why.' },
    { q: 'Denials are rising across three payers, and your team has five different theories. What should you use first?', a: 2,
      o: ['The 5 Whys, starting from the theory with the most support', 'A priority grid, so that the highest balances are worked first', 'A fishbone, so that all the causes are visible before you choose', 'A 3-line flag, so that your Team Lead can pick the right theory'],
      w: ['The 5 Whys goes deep on one path. You’d be choosing the path before seeing the others.', 'This helps you order the work, but it doesn’t explain why denials are rising.', '', 'Flagging the pattern is sensible, but passing on five theories leaves your Team Lead to investigate.'],
      fb: 'The fishbone shows every path. Once you’ve chosen one to check, the 5 Whys can take you deeper.' },
    { q: 'Your fishbone vote says the top cause is “errors by a new hire.” What should you do next?', a: 1,
      o: ['Arrange refresher training for the new hire this week', 'Compare the new hire’s denial rate with the team’s rate', 'Vote again until everyone agrees on the same top cause', 'Flag the errors to your Team Lead and suggest coaching'],
      w: ['You’d be fixing something you haven’t confirmed. The real cause might be elsewhere.', '', 'More agreement isn’t more proof. The next step is data.', 'You’d be raising a concern about a person based only on a vote.'],
      fb: 'A vote tells you what to check first. If the rates are the same, the new hire isn’t the cause.' },
    { q: 'Which of these should you fix yourself, without flagging it?', a: 0,
      o: ['A duplicate denial that has a standard correction process', 'A write-off that’s only a few dollars above your approved limit', 'A denial reason you’ve now corrected on fifteen claims this week', 'A client’s request to skip one step on their urgent accounts'],
      w: ['', 'Even a few dollars over is beyond your authority. The size of the gap doesn’t matter.', 'You can fix each one, but fifteen in a week is a pattern. Someone needs to know.', 'It’s a small change, but any change to the process needs your Team Lead’s agreement.'],
      fb: 'It’s a one-off, it’s within your role, and the steps are clear.' },
    { q: 'You think a patient’s statement may have gone to the wrong address, but you’re not certain. What do you do?', a: 3,
      o: ['Confirm the address with the client first, then escalate if it’s wrong', 'Correct the address today, then mention it in your next one-to-one', 'Record it in the account notes, so there’s a trail if anyone asks', 'Escalate it now, and say clearly what you know and what you don’t'],
      w: ['Waiting for proof costs time you may not have. A possible PHI issue is enough reason to escalate.', 'The correction doesn’t deal with the information that may already have been shared.', 'A note is useful, but nobody is alerted by it. This needs to reach your Team Lead now.', ''],
      fb: 'Possible PHI issues are escalated immediately. You don’t need to be certain first.' },
    { q: 'Which message is the strongest 3-line flag?', a: 2,
      o: ['“Payer C eligibility denials are rising fast. It’s getting serious for the client. Can you look into it as soon as possible?”', '“18 Payer C claims were denied for eligibility this week. The total is $22K. I’ve attached the full list for you to review.”', '“18 Payer C claims were denied for eligibility this week. $22K is at risk. Can we ask the client to re-check coverage?”', '“$22K is at risk with Payer C. The client’s front desk isn’t checking eligibility. Can you ask them to be more careful?”'],
      w: ['There’s no number and no suggestion, so your Team Lead has to start from zero.', 'The facts are good, but there’s no suggestion. Your Team Lead has to work out what you need.', '', 'It states a cause nobody has checked, and it blames the client’s staff.'],
      fb: 'It gives the facts, the value at risk and a next step your Team Lead can say yes to.' },
    { q: 'The team has time to work one account before noon. High balance means $5,000 or more, and a close deadline means 10 days or fewer. Which one comes first?', a: 1,
      o: ['$14,500, with 48 days left to file', '$6,800, with 6 days left to file', '$420, with 2 days left to file', '$7,200, with 25 days left to file'],
      w: ['It’s the biggest balance, but it has time. Plan it with an owner and a date.', '', 'It’s the closest deadline, but there’s far less to lose. Do it next.', 'It’s a high balance, but 25 days isn’t a close deadline. Plan it.'],
      fb: 'It’s the only account with a high balance and a close deadline.' },
    { q: 'You’re covering for your ATL. Four of today’s ten accounts have the same payer and denial reason. One of the four is only $150, with 50 days left. What do you do with that one?', a: 2,
      o: ['Leave it out of the flag, because it isn’t urgent and the balance is low', 'Work it before the others, because a small balance is quick to resolve', 'Include it in the flag, because it’s evidence of the same root cause', 'Flag it on its own, because its deadline is different from the others'],
      w: ['Its priority is low, but it’s still part of the pattern. Leaving it out makes the problem look smaller.', 'Quick isn’t the same as important. It would take time from accounts with close deadlines.', '', 'Separate flags hide the pattern. One cause needs one flag.'],
      fb: 'Priority decides what you work first. The pattern decides what goes in the flag.' }
  ]
};
