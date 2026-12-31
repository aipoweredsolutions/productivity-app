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

## Hosting

Host this repository as a static website, for example on Cloudflare Pages or Netlify. Both work with a private repository. There's no build step: set the build command to `exit 0` and the build output directory to `/`. Then share the web address they give you with shoppers.

## Updating

The demo is made from the full app in [productivity-standalone](https://github.com/aipoweredsolutions/productivity-standalone). When the full app changes, run `python3 tools/make-demo.py ../productivity-app/index.html` in that repository, then commit and push `index.html` here.

## License

For personal use only. No redistribution, resale, or repackaging.
