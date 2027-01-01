---
name: tastymonials
description: Prepare a testimonials UI for a business website from its Google Business Profile reviews. Asks for the profile link, whether the showcase should be static text or a video-style iPhone template, how many to show (static), and whether to show business photos in the phone header. Filters the most exciting 5-star reviews (maximum 10) and outputs either a static HTML testimonial page with stars and tags, or a swappable iPhone template page where reviews scroll slowly in a loop. Use when the user asks for testimonials, a reviews section, social proof, or a review video for their website.
---

# Tastymonials

Turn a business's Google reviews into a website-ready testimonials UI.

**Goal:** prepare the testimonials UI for a website, using only real reviews from the business's Google Business Profile.

## Step 0: Intake (ask one question at a time, in this order)

1. **Google Business Profile link.** Ask for the public Google Maps / Business Profile URL. Do not guess it from the business name.
2. **Showcase type.** Ask: "Should the testimonials be simple static text on a page, or a video-style iPhone (an iPhone mockup with reviews scrolling slowly in a loop)?" Offer both as options.
3. **Count (static only).** If static, ask how many testimonials to show. Suggest 6 as the default (range 3 to 10; 10 is the maximum). For video, skip this question and use 8 reviews (never more than 10).
4. **Thumbnails (video only).** Ask: "Should I show photos from the Google profile (business photos and logo) in the phone header, or skip them?" Offer both as options. For static, do not ask.
5. **Display names (default, mention it).** Show reviewers as first name plus last initial (for example "Jane D."). Only use full names if the user asks, and never show reviewers' profile photos.

Do not ask for anything else up front. Everything else is derived from the reviews.

## Step 1: Get the reviews

1. Open the profile link in the built-in browser (Browser pane). Short links (`share.google/...`) redirect to a Google Search page with the business panel. Click "View all Google reviews" and read the review dialog's text, scrolling only as far as Step 1.4 allows. A plain `WebFetch` usually fails because Google renders reviews with JavaScript.
2. Use only read-only controls. Never click "Write a review", "Add photos", or anything that posts to Google. If the reviews are not readable, ask the user to paste them. Suggest copying from the profile's review list, or sharing an exported file (CSV, JSON, or text). Do not guess or fill in reviews.
3. Do not bypass login walls, CAPTCHAs, or bot checks, and do not scrape at volume.
4. Collect only what is needed. Sort by "Highest rating" or "Most relevant" first, then stop as soon as you have 10 eligible reviews (they pass the Step 2 eligibility rules) or the list ends. Never load or save the whole list. 10 reviews is the maximum for any output.
5. Save the collected reviews to `tastymonials-output/raw-reviews.json` in the current project folder. Each entry has: `author`, `stars`, `text`, `date`, `city` (only if shown), `source_url`.
6. Tell the user how many reviews you collected and that you stopped early. Do not claim anything about reviews you did not read.

## Step 2: Filter the exciting reviews

Eligibility (exclude if any apply):
- Stars below 4, or no text (a star rating alone is not a testimonial).
- Fewer than about 12 words.
- Contains a phone number, email, street address, or other personal contact details.
- Is a reply from the business owner, spam, off-topic, or a duplicate of another review.
- Bashes a competitor or another person by name.
- Makes a medical, legal, financial, or guaranteed-outcome claim. Flag these for the user instead of publishing them.

Score each eligible review. Higher scores attract customers:

| Signal | Points |
|---|---|
| 5 stars | +5 (4 stars: +2) |
| Concrete result (numbers, time frame, measurable outcome, "saved", "doubled", "in two weeks") | +3 |
| Transformation or emotion ("finally", "changed my life", "relief", "couldn't believe") | +2 |
| Names a specific service, staff member, or moment that stood out | +1 |
| Recommendation ("would recommend", "highly recommend") | +1 |
| Length 30 to 250 words | +2 |

Selection:
- Take the top N by score (N = the count from intake; 8 for video; never more than 10).
- Avoid near-duplicates. Spread picks across different services and staff if the reviews allow it.
- If fewer than N pass, show fewer and tell the user. Do not pad with weak reviews.

Show the user the selected list (author, stars, first 15 words) and ask them to confirm or swap picks before building. In the same check, ask them to set a gender icon for each selected reviewer (see Step 3). This is a quick check, not a new intake.

## Step 3: Tags and gender icon

### Tags (static and video)

Tags are shown on every card in both outputs, static and video. Build them only from what is present in the review text or the reviewer's visible profile:
- **Service or topic:** what the review names, such as a service ("SSD upgrade", "Panchakarma"), a visit type ("Dine in", "Dinner") or an order type ("Party order"). Give each card at least one tag whenever the review names something like this.
- **City:** from the reviewer's visible location or a place they name in the review.
- **Badge:** "Local Guide" when Google shows it on the reviewer's profile.
- **Date:** shown in the attribution line, not as a chip.

Leave a card with no tags only when the review names nothing. Never invent a tag to fill a slot. Gender is not a tag: it is shown as the icon below.

### Gender icon (static and video)

Every card shows a small person icon before the reviewer's name: a male icon, a female icon, or a neutral icon. It is set by a `gender` field on each review (`"male"`, `"female"`, or `""` for neutral).

- Never infer gender from a name, profile photo, or pronouns used about someone else. Guessing misgenders real people.
- Set `"male"` or `"female"` only when the reviewer states it about themselves (for example "as a mother of two") or the user tells you.
- Ask the user once, during the Step 2 check, with the selected reviewers listed by display name: "Which icon should each reviewer get: male, female, or neutral?" If they skip it or do not answer, use neutral for everyone.

## Step 4: Build the output

Write everything into `tastymonials-output/` in the current project folder. Do not edit the review wording. Copy each review exactly as written. If a review must be trimmed for layout, use an ellipsis and tell the user which ones were trimmed.

### If the user chose static: `tastymonials-output/static/`

- `index.html`: one self-contained file with inline CSS. No external scripts.
  - Responsive card grid (1 column on mobile, 2 to 3 on desktop).
  - Stars rendered as ★ characters, with `aria-label="5 out of 5 stars"`.
  - Review text in quotes, then attribution: person icon, then "Jane D. · 3 months ago · Google review". The icon is an inline SVG (male, female or neutral, picked by `gender`), with `aria-hidden="true"`.
  - Tag chips from Step 3 on every card that has tags.
  - A "Read all reviews on Google" link to the profile URL.
  - A plain heading such as "What our customers say". Do not add Review or AggregateRating schema markup. Google does not allow self-serving review markup for the business's own site.
- `reviews.json`: the selected reviews, for reuse in the website's CMS or code.

Open the page in the browser preview to check it on desktop and mobile widths.

### If the user chose video: `tastymonials-output/video/` (a template page, no recording)

Deliver an HTML template that plays in the browser. Do not record or export a video file, and do not install Playwright or ffmpeg. If the user wants a video file, they can screen-record the page themselves.

- `reviews-data.js`: the only file the user edits. It sets `window.TASTYMONIALS = { title, logo, photos, rating, sourceLabel, secondsPerReview, reviews }`.
  - Each review has `name`, `gender`, `stars`, `date`, `tags`, and `text` (word for word).
  - Start the file with a comment that explains how to swap reviews and change the speed.
  - Do not store a total review count. It goes stale because reviews are not fetched live. If a `rating` is shown, tell the user it is typed in by hand.
- `mockup.html`: loads `reviews-data.js` with a relative `<script src>` (works when opened from disk) and renders everything from it.
  - A 1080 x 1920 (9:16) stage, scaled to fit any window, with a centered iPhone frame (rounded bezel, Dynamic Island).
  - Inside the screen, a fixed header and a review list that scrolls upward slowly using CSS `@keyframes` with `translateY(0)` to `translateY(-50%)`, `linear`, `infinite`.
  - Build the list twice so the loop is seamless. The two halves must be the same height, with the same margin on every card.
  - Use at most 10 reviews (`slice(0, 10)`). Animation duration = reviews x `secondsPerReview` (default 12 seconds each). Slow is the goal.
  - Each card: stars, quoted review, attribution with the person icon before the name (male, female or neutral, picked by `gender`; "Jane D. · 3 months ago · Google review"), and the tag chips from Step 3. Tags are required on video cards just as on static ones.
  - Plain, brand-neutral background. Match the business's colors only if the user gives them.
- Thumbnails, only if the user said yes in Step 0:
  1. On the profile panel, click "See photos" (read-only). Never click "Add photos".
  2. Pick 2 business photos (storefront, interior, products) and the profile logo. Skip photos with people in them unless the user asks.
  3. Link the Google image URLs in `photos` and `logo` (for example `https://lh3.googleusercontent.com/...=w600-h400-n-k-no`). Do not download them. Look at each image before choosing it.
  4. In the header, show the photos as a strip above the title, with the logo beside the title. An image that fails to load must hide itself.
  5. Tell the user that Google marks gallery photos as possibly copyrighted, that they should confirm the business has the right to use them, and that the links may stop working. For a permanent site, they should save their own copies.
  If the user said no, leave `photos` and `logo` out. The header is then just the title and rating.
- Preview: the preview pane cannot load local script files from disk. From inside the video folder, run `python3 -m http.server 8765 --bind 127.0.0.1`, open `http://127.0.0.1:8765/mockup.html` in the Browser pane, and stop that server when the user is done.

## Step 5: Verify before handing off

- Every review text in the output matches `raw-reviews.json` exactly (except any trims the user approved).
- Every star count matches the source.
- No tags appear that are not in the source, and every card whose review names a service or topic has at least one tag (video as well as static).
- Every card shows a person icon before the name, and each icon matches the `gender` the user confirmed (neutral when they did not).
- No contact details or personal data appear in the output.
- Static: the page renders at mobile and desktop widths with no horizontal scroll.
- Video: the page shows two copies of every card, the animation duration is set, the stage fits the window, and the loop has no visible jump at the seam. If thumbnails were chosen, check that each image and the logo actually loaded (`naturalWidth` above 0).

## Step 6: Hand off

- Report the output paths, the selected reviews, and any exclusions (with a short reason each, especially medical or legal claims).
- Ask before publishing anything to the live website, posting it anywhere, or uploading the video. Publishing is outward-facing and needs the user's go-ahead.

## Rules

- Use only real reviews from the user's profile or paste. Never invent, edit meaning, merge, or translate reviews silently.
- Keep attribution and the link back to the Google profile on every testimonial.
- Default to first name plus last initial. Ask before showing more.
- Do not infer gender, ethnicity, or other personal traits from names or photos. The gender icon follows this rule: male or female only when the reviewer stated it or the user told you, otherwise neutral.
- Do not bypass Google's access controls or scrape at volume.
- Show business photos only if the user said yes. Never show reviewers' profile photos, and never click anything that posts to Google.
- Keep all outputs in `tastymonials-output/` so they are easy to review and delete.
