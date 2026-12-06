# CS208 Full Stack Final Project - Donut Shop Application

- **Authors:** Amanda Halverson and Kairi Townsend
- **GitHub:** https://github.com/Violabug/CSS-208-Final-Project
- **Term:** Fall 2026

## Project Description

This is our final project for CS 208: a website for the donut shop 'Downtown Donuts',
using Express for page navigation and working with SQL for an updatable Comments page.
The page can be accessed using the following instructions each time the program is
opened in a Codespace.

## Install the Database

To set up the database, run the `install_db.sh` script in the setup_scripts
directory. This script will install MariaDB and start the server running.
You only need to run this script once per Codespace. If you are experiencing problems,
please refer to the troubleshooting section before requesting assistance or rerunning
the setup scripts.

```bash
./setup_scripts/install_db.sh
```

Use the following for questions that the script asks:

* Enter current password for root (enter for none): Enter
* Switch to unix_socket authentication [Y/n] n
* Change the root password? [Y/n] Y
* Set the password to 12345 (it doesn't show what you type) repeat
* Remove anonymous users? [Y/n] Y
* Disallow root login remotely? [Y/n] Y
* Remove test database and access to it? [Y/n] Y
* Reload privilege tables now? [Y/n] Y

## Create the Database Tables

Create the initial tables by running the following command and entering the password:

```bash
sudo mysql -u root -p < ./setup_scripts/create_demo_table.sql
```


## Install Dependencies

Install the required dependencies using npm:

```bash
npm install
```

## Run the Application

Start the application using the following command:

```bash
npm start
```

## Access the Application

On Codespaces, if the blue button to open in the browser doesn't pop up, you can
access the application by forwarding port 3000. Open the forwarded port in your
browser to view the application.


## Design Decisions

### Consistent template structure and styling
- Choice: Shared a single layout.pug base template across views alongside unified global CSS rules for typography, headings, and page containers instead of duplicating markup or per-page stylesheets.
- Why: Keeps visual hierarchy, spacing, and branding uniform across every route while making site-wide adjustments faster and less error-prone during development.
- Choice: Shared a single layout.pug base template across views alongside unified
global CSS rules for typography, headings, and page containers instead of duplicating
markup or per-page stylesheets.
- Why: Keeps visual hierarchy, spacing, and branding uniform across every route
while making site-wide adjustments faster and less error-prone during development.
### Fluid Typography & Responsive Width Clamping
- Choice: Used CSS clamp() for headings, body text, and the main content column (width:
clamp(300px, 50vw, 140ch)) rather than fixed pixel widths.
- Why: Prevents text lines from stretching awkwardly wide on large desktop monitors or
overflowing on mobile screens, maintaining comfortable reading line lengths across all
viewports without writing dozens of media queries.
### Footer Pinning with Flex Column + 3-Column Grid
- Choice: Made html, body a vertical flex container with margin-top: auto on .site-footer and a 3-column CSS Grid (.footer-sections) instead of fixed positioning or manual spacing.
- Why: Keeps the footer anchored cleanly at the bottom of short pages without floating over content or leaving awkward gaps on taller pages, while organizing store info neatly across three balanced columns.

## Edge Cases

- Server or API Unreachable: Caught network/fetch failures and non-OK responses on the client (and database/route errors on the Express server) so the page stays intact and displays a clear, user-friendly status message instead of crashing or breaking the UI.
- Whitespace-Only Comment: Trimmed submitted text with .trim() and validated length before sending or inserting into MariaDB, rejecting blank or whitespace-only submissions with a clear validation message rather than saving empty comments.
- Extremely Long Input (e.g., 10,000 Characters): Enforced a maximum character limit on both the form input/validation logic and database schema/query handling, rejecting or truncating oversized input cleanly with feedback instead of causing layout overflow or database errors.
- Rapid Double-Click on Submit: Disabled the submit button and guarded the submission handler with an in-flight/submitting state flag as soon as a request starts, re-enabling it only after the request completes or fails to prevent duplicate entries.

## Challenges & Learnings

- We consistently faced issues with rendering the different pages when navigating between
them, during which we tended to just copy and paste the stack trace into AI, which did an
excelent job diagnosing the issues, one of which turned out to be as simple as a missing
definition in the app.js file that was popping a refference error every time we tried to
render a page other than the home page.
- Getting the comments page to include timestamps also turned out to be a hastle, not only
for looking up the proper query words to use, but once we had adjusted the CREATE TABLE query,
we were running into issues where despite having added a timestamp column, timestamps simply
were not being stored. We tried adding the column using a seperate query, and at one point
attempted replacing the automatic timestamp functions in the query with Express input from
a hidden form. Needless to say this did not work because as it turns out, the phrasing of
our CREATE TABLE query wouldn't replace the old timestamp-devoid table that our machines still
had stored from the first time we ran the program.

## Citations
- The conceptual outlining and debugging was aided by Google Gemini and Copilot.
- The designing and color scheme was provided by the Downtown Donuts Brand Guidelines.
- All other knowledge provided by Stack Overflow and the CS 208 Course Materials.