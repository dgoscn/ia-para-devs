# IA para Devs - FIAP PosTech landing page

Academic front-end project. A three-route single-page app that simulates the landing page of the PosTech "IA para Devs" course, built for a web development test.

It uses plain HTML, CSS and JavaScript with a hash-based router, so it runs on GitHub Pages with no build step.

> This is a student recreation for study purposes. It is not the official site and has no link to the institution. The enrollment form is a demo and sends or stores nothing.

## Structure

```
portal-aluno/
  index.html          app shell and single mount point
  css/styles.css      theme and layout
  js/app.js           hash router, data and the three views
  README.md
```

## Routes

| Hash          | Page                                       |
|---------------|--------------------------------------------|
| `#/`          | Home with hero, audience and benefits      |
| `#/conteudo`  | 5 course phases and the tech stack         |
| `#/matricula` | Pricing, enrollment form and FAQ           |
| `#/login`     | Student login, demo credentials            |
| `#/portal`    | Student area with the curriculum grid      |

The router lives in `js/app.js`. It reads `location.hash`, picks the matching view and re-renders the page. A hash router is used on purpose, because it never hits the GitHub Pages 404 on refresh the way a path-based router would.

The `#/portal` route is guarded. Without the demo login it redirects to `#/login`.

## Student login

The login is a front-end demo. Credentials are checked in the browser and nothing is sent or stored on a server.

- E-mail: `diego.amaral@fiap.com.br`
- Senha: `fiap2026`

After login you reach the student area with the curriculum grid split into first and second semester. The second semester is shown by default, since it is the current period. To change the credentials or the grid data, edit the `STUDENT AREA` section near the middle of `js/app.js`.

## Run locally

Open `index.html` directly in the browser, or serve the folder:

```
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish on GitHub Pages

1. Create a new repository on GitHub, for example `ia-para-devs`.
2. Push these files to the `main` branch:

```
git init
git add .
git commit -m "IA para Devs landing page"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/ia-para-devs.git
git push -u origin main
```

3. In the repository, go to `Settings` then `Pages`.
4. Under `Build and deployment`, set the source to `Deploy from a branch`, pick branch `main` and folder `/ root`, then save.
5. Wait about a minute. Your site goes live at `https://SEU_USUARIO.github.io/ia-para-devs/`.

All asset paths are relative, so the app works correctly under that repository subpath.

## Customize

- Course data and copy live in the `DATA` section at the top of `js/app.js`.
- Colors and spacing live in the `:root` variables at the top of `css/styles.css`. The accent is `--pink`.
