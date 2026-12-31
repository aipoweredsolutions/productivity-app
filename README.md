# Productivity Planner demo

A free demo of Productivity Planner for Etsy shoppers. It runs in the browser, so people can try the planner before they buy: tasks, projects, goals, habits, finances, wellbeing, notes, journal and the vision board.

**Get the full app:** [Life Productivity Planner on Etsy](https://www.etsy.com/listing/4620010933/life-productivity-planner-adhd-friendly)

## Screenshots

| Overview | Goals |
| --- | --- |
| ![The demo on a computer, with the demo banner at the top](screenshots/demo-overview.jpg) | ![Goals with colour cards](screenshots/demo-goals.jpg) |

On a phone:

<p>
  <img src="screenshots/demo-phone-overview.jpg" alt="The demo on a phone, with the demo banner at the top" width="250">
  <img src="screenshots/demo-phone-planner.jpg" alt="Daily planner on a phone" width="250">
  <img src="screenshots/demo-phone-habits.jpg" alt="Habit tracker on a phone" width="250">
</p>

## How the demo differs from the full app

- A banner at the top says it's a demo, that data clears when the browser closes, and links to the Etsy listing.
- It opens with the example workspace (a fictional teacher's week). Visitors can start blank instead on the welcome screen.
- Changes last only until the browser is closed. Reloading the page keeps them, and a new tab starts fresh.
- Back up, Restore and Sync between devices are turned off. They show an "Available in the full app" message with a Buy on Etsy button.
- Settings → About & help has a "Get the full app" button.
- It's a plain web page. There's no install option and no offline mode.
- It never reads or changes data saved by the full app, even when both are on the same website.

## Files

| File | What it does |
| --- | --- |
| `index.html` | The whole demo in one file. |
| `screenshots/` | Pictures for this page. The demo never loads them. |
| `wrangler.jsonc` | Cloudflare hosting settings. |
| `.assetsignore` | Files Cloudflare doesn't publish: `screenshots/` and this page. |

## Hosting

This repository is ready for Cloudflare: it includes `wrangler.jsonc`, so there are no build settings to fill in. In the Cloudflare dashboard go to **Workers & Pages** → **Create application** → **GitHub**, pick this repository, keep the project name `productivity-app` and select **Save and Deploy**. Then share the web address Cloudflare gives you (it ends in `workers.dev`, or connect your own domain). If you choose a different project name, change `name` in `wrangler.jsonc` to match, or the builds fail.

Netlify also works with a private repository. It needs no build command; publish the repository folder.

## Updating

The demo is made from the full app in [productivity-standalone](https://github.com/aipoweredsolutions/productivity-standalone). When the full app changes, run `python3 tools/make-demo.py ../productivity-app/index.html` in that repository, then commit and push `index.html` here.

## License

For personal use only. No redistribution, resale, or repackaging.
