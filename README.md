![MeuHorário UFBA](app/assets/images/meuhorario.jpg)

# MeuHorário 2

A class enrollment simulator for students of the Universidade Federal da Bahia (UFBA): pick your course, browse its disciplines and prerequisites, and build a weekly schedule without time conflicts.

> **MeuHorário UFBA has been retired.** UFBA replaced SIAC, its old academic system, with SIGAA, and the site would need deep changes to support it. With similar new initiatives appearing, it was retired to make room for the new generations of students.
>
> Thanks to everyone who built their schedule here! The farewell page (in Portuguese) is at [meuhorarioufba.com.br](https://meuhorarioufba.com.br/).

## Where to build your schedule now

- [CADEE](https://github.com/ic-ufba/cadee-sistema): schedule planner with class selection, synced with SIGAA.
- [SIGAA UFBA API](https://github.com/ic-ufba/sigaa-ufba-api): for developers, an API and Python library maintained by UFBA's Computing Institute.

These are independent projects, not affiliated with MeuHorário.

## A bit of history

The original MeuHorário was created by Rodrigo Rocha in 2004 to help UFBA students plan their enrollment every semester.

In 2016, I, Gabriel Erbetta, created MeuHorário 2, also known as MeuHorário UFBA, as a new version of the same idea. It was my undergraduate thesis, [MeuHorário 2: uma aplicação web para simulação de matrícula](https://repositorio.ufba.br/items/c98f4b5e-3bc0-46d6-bfb1-b49a314acb65) (in Portuguese), and I maintained it in my free time, with minimal updates, until 2025, when UFBA replaced SIAC with SIGAA.

## How it works

It is a Rails 7 application with PostgreSQL, server-rendered pages and jQuery.

1. **Scraping:** the `scraper:*` tasks read the public SIAC pages and the enrollment guides published by SUPAC, and stored courses, disciplines, prerequisites, classes, schedules and professors in the database. Pages were processed in parallel, using a queue and threads. The code is in [`app/lib/scrapers`](app/lib/scrapers).
2. **Browsing:** students pick an area and a course, then see its curriculum by semester, the electives and the classes offered. Hovering over a discipline highlights its prerequisites and the disciplines it unlocks.
3. **Schedule:** selecting a class adds it to the weekly schedule, and time conflicts are outlined in red. The schedule is saved in the browser's `localStorage`, with no login, and can be exported as a PDF.

## Running locally

You need Docker with Docker Compose. From the project root:

```sh
docker compose up -d --build
docker compose exec web rails db:setup
docker compose exec web rails dev:seed
```

Then open <http://localhost:3000>.

`dev:seed` loads data from the 2020.1 semester, stored in `db/dump.json`. The `scraper:*` tasks depend on UFBA's old systems and no longer work.

To stop the app, use `docker compose stop`. `docker compose down` removes the containers, so you will need to run `db:setup` and `dev:seed` again afterwards.

## Contact

This project is no longer updated, but if you want to talk, you can reach me on [GitHub](https://github.com/GabrielErbetta/) or [LinkedIn](https://br.linkedin.com/in/gabriel-erbetta).
