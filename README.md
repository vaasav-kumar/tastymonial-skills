# tastymonials

An agent skill that turns a business's Google reviews into a website-ready testimonials UI.

You give it a Google Business Profile link. It reads the reviews, keeps the most exciting 5-star ones (10 at most), and builds one of three outputs. Every review is shown word for word, with a link back to Google.

## Output types

| Output | What you get | Example |
| --- | --- | --- |
| **1. Static** | A testimonial page: a grid of cards with stars, review text, reviewer, date and tags | [`examples/static/`](examples/static/) |
| **2. Video with thumbnail** | An iPhone whose screen scrolls the reviews slowly in a loop, with business photos and the logo in the phone header | [`examples/video-with-thumbnail/`](examples/video-with-thumbnail/) |
| **3. Video without thumbnail** | The same iPhone loop, with only a title and rating in the header | [`examples/video-without-thumbnail/`](examples/video-without-thumbnail/) |

"Video" means an HTML page that plays in the browser. The skill does not record an MP4. To get a video file, screen-record the page.

| Static | Video with thumbnail | Video without thumbnail |
| --- | --- | --- |
| ![Static testimonial page](assets/static.png) | ![iPhone with photos in the header](assets/video-with-thumbnail.png) | ![iPhone without photos](assets/video-without-thumbnail.png) |

## What the skill asks

When you invoke the skill, it asks these in order:

1. **Google Business Profile link.** A link to one business (a `share.google/...` link or a Maps link). A search results page with many shops does not work.
2. **Showcase.** Static text on a page, or the video-style iPhone.
3. **Count (static only).** 3 to 10 testimonials, default 6. Video uses 8.
4. **Thumbnails (video only).** Show business photos and the logo in the phone header, or skip them.

After it picks the reviews, it shows the list and asks you to confirm or swap them. In the same check it asks which **gender icon** each reviewer gets: male, female, or neutral.

Reviewer names default to first name plus last initial, for example "Jane D.".

## How it works

1. Opens the profile in the browser pane and reads the review list. It sorts by "Highest rating" and stops as soon as it has 10 eligible reviews. It never loads the whole list.
2. Drops reviews that are under 4 stars, very short, contain contact details, or make health, legal, financial or guaranteed-result claims. Those are flagged for you, not published.
3. Scores the rest (stars, concrete results, emotion, specific service, recommendation, length) and takes the top N.
4. Adds tags to every card, in both static and video: the service, dish or visit type the review names, the city if stated, and "Local Guide" when Google shows it. It never invents a tag.
5. Puts a small person icon (male, female or neutral) before each reviewer's name, on every card in both outputs. Gender is never guessed from a name, photo or pronoun. The icon is male or female only when the reviewer stated it or you told the skill. Otherwise it is neutral.
6. Builds the output in `tastymonials-output/` in your current folder.

## Install

Copy this folder into your Claude Code skills folder:

```bash
cp -R tastymonials ~/.claude/skills/tastymonials
```

Then run `/tastymonials` and paste a Google Business Profile link.

## Use the examples without the skill

Each example opens straight from disk. There is nothing to install or build.

**Static.** Open `examples/static/index.html`. To change the reviews, edit the `REVIEWS` list near the bottom of the file. Set `gender` to `"male"` or `"female"` to change the icon before a name. `reviews.json` holds the same data for use in a CMS or other code.

**Video (both types).** Open `mockup.html`. Everything it shows comes from `reviews-data.js` in the same folder:

| Setting | What it does |
| --- | --- |
| `title`, `rating`, `sourceLabel` | Header text. The rating is typed in by hand, so update it yourself |
| `secondsPerReview` | Scroll speed. Bigger is slower. Loop length is reviews x this number |
| `reviews` | Each has `name`, `gender`, `stars`, `date`, `tags`, `text`. At most 10 are shown |
| `gender` (per review) | `"male"`, `"female"` or `""` for the neutral icon before the name |
| `logo`, `photos` | Optional image links for the header. Leave them out for no thumbnails |

The phone scales to fit any window.

## Files

| Path | What it is |
| --- | --- |
| `SKILL.md` | The skill instructions |
| `examples/static/` | Static testimonial page: `index.html` and `reviews.json` |
| `examples/video-with-thumbnail/` | iPhone loop with photos: `mockup.html` and `reviews-data.js` |
| `examples/video-without-thumbnail/` | iPhone loop without photos: `mockup.html` and `reviews-data.js` |
| `assets/` | Screenshots used in this README |

## Things to know

- **Not live.** The output is a snapshot. Reviews, the rating and the count do not update on their own. The output shows no review count because it would go stale.
- **Maximum 10 reviews.** For any output.
- **Photos are linked, not downloaded.** The thumbnails load from Google's image addresses. Google marks gallery photos as possibly copyrighted, so confirm the business may use them. The links can also stop working. For a permanent site, save your own copies and point `photos` and `logo` at them.
- **No review schema.** The static page does not add Review or AggregateRating markup, because Google does not allow self-serving review markup for a business's own site.
- **Reading Google needs a browser.** A plain page fetch usually returns no reviews. If the browser cannot read them, the skill asks you to paste them. It never invents reviews and never bypasses sign-in or bot checks.
- **Never posts to Google.** It only uses read-only controls, and it asks before publishing anything.
- **The examples use real reviews.** They come from three real businesses' public Google reviews, shown with shortened names. Replace them before using the examples for anything else.
