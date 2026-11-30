# Devlog - The Life Quest Log

## 2026-11-25/26 - Day 0: The idea (Late night brainstorm)
**Decisions**
- Concept: a story-driven, game-like, halal learning app for adults
- Goal: create a new niche instead of joining an existing one
- Season 1: Cyber Detective - each case teaches one common scam
- First playable prototype of Case 01: The Fake CEO

**Why**
- Nostalgia, but still full of learning. Learning doesn't have to be boring.
- Just because you've grown up doesn't mean you have to stop playing. You can do both.
- AI is making scams smarter. Anyone can fall for a scam.

## 2026-11-26 - Day 1: Brand, mascot and setup
**Decisions** 
- Name: The Life Quest Log, handle @playlifequestlog everywhere
- Accounts: project Gmail, Instagram, TikTok and YouTube, secured with 2FA
- Mascot: Mr. Figgy, a pixel owl detective (fig hat, amber eyes)
- Mr. Quest: a hidden game master behind all the scams
- Animal world: players create their own animal detective
- Story flow: the player misses the scam, Mr. Figgy steps in
- Halal by design: no music, no loot boxes, no interest
- Points: start at 100, lose points for mistakes, earn new ones daily
- Videos show the hook, the app has the full case
- Repo created: playlifequestlog (public, no license)
- Season 1 story line drafted (To be rewritten in my own words)

**Why**
- Animal characters fit with the owl concept
 
**Next**
- Start building the app: clone the repo and build the first scene

## 2026-11-27 - Day 2

**Done**
- Cloned the repo to my Mac and set up VS Code
- Wrote my first HTML page (index.html)
- Set Git to use a private noreply email
- Pushed my first commit

**Next**
- To Style the page with CSS (Dark purple, pixel look)
  
## 2026-11-28 - Day 3: Domain and email

**Done**
- Registered playlifequestlog.com at Cloudflare (Free plan, auto-renewal)
- Set up hello@playlifequestlog.com with Cloudflare Email Routing, forwarding to the project Gmail, tested and working
- Characters: Sunny the bunny, Benny the bear (CEO), Chippy the beaver (IT), Mr. Quest the mimic octopus, Shadow the lyrebird

**Decisions**
- Cloudflare as registrar and future host for the demo page
  
# 2026-11-29 - Day 4: The game engine works

**Done**
- Styled the page with CSS: night-purple background, yellow title, dialog box
- Built a Continue button with JavaScript (linked script.js with defer)
- Built the story engine: scenes stored as a list, show() displays one at a time
- Added the five Case 01 scenes from the video script
- Added choices A and B that appear on the last scene
- Results: A = GAME OVER (-40 points), B = CASE SOLVED
- Arcade scoreboard (HUD) with CASE 01 and SCORE, built with flexbox, works on mobile
- Switched to a dark retro RPG-style dialog box (dark box, white border)
- Learned to debug with the Safari console (show.toString(), checking variables)
- Bugs I fixed: scr instead of src, "text" instead of "next", lenght instead of length (twice!), ChoiceA with a capital C, a comma instead of a dot, spaces in "32 px"
  
**Why**
- The arcade scoreboard makes it feel like a real retro game, and the score dropping makes GAME OVER more dramatic

**Next**
- Lesson + waitlist text + Play again
