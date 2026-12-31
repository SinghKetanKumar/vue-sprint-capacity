# Sprint capacity planner | Vue.js

Can we commit to an audit dashboard if the settlement migration slips? Change team size, leave or on-call reserve to see how those decisions change scope.

## Run

Use Node 24. Run `npm ci`, then `npm test` for nine checks. Run `npm start` and open the printed local URL. Use `npm run build` to produce static assets.

## Lead a planning review

Four engineers × ten days minus five days of leave leaves 35 person-days. Reserving 20% for support leaves **28 delivery days**. The compatibility work and migration take 21. The eight-day dashboard misses by one day. The independent handbook fits, leaving four days free.

Reduce the team to three. Now the migration misses by one day. The dashboard fits the remaining effort budget at its turn, but its prerequisite is absent. Discuss a smaller migration slice before promising the dashboard.

## System design

Vue computes a fresh plan from four inputs. The pure planning function reserves whole days, then walks an ordered backlog once. A set records completed selections. This takes linear time and space under average constant-time lookup. Priority order must put prerequisites first. This is a scope budget, not a calendar scheduler. It assumes interchangeable engineers and ignores parallelism, holidays and skill bottlenecks.

[Engineering portfolio](https://github.com/SinghKetanKumar)

Run `npm run build && node ui.mjs` for a local jsdom smoke test of the compiled interface.
