# CS208 Full Stack Final Project - Donut Shop Application

Names: Amanda Halverson and Kairi Townsend
Fall 2026

## Project Description

Hello, everyone! This is our final project for CS 208: a website for the donut shop 
'Downtown Donuts', using Express for page navigation and working with SQL for an 
updatable comments page. The page can be accessed using the following instructions 
each time the program is opened in a Codespace.

## Setup Instructions

1. To set up the database, run the `install_db.sh` script in the setup_scripts
directory. This script will install MariaDB and start the server running. You
only need to run this script once per Codespace.
```bash
./setup_scripts/install_db.sh
```

2. Create the initial tables by running the following command:
```bash
sudo mysql -u root -p < ./setup_scripts/create_demo_table.sql
```

3. Install the required dependencies using npm:
```bash
npm install
```

4. Start the application using the following command:
```bash
npm start
```
to host it on port 3000. Open the
forwarded port in your browser to view the application.

## Design Decisions

stuff

## Edge Cases

stuff

## Challenges & Learnings

stuff

## Citations
- The conceptual outlining and debugging was aided by Gemini and Copilot
- The designing and color scheme was provided by the Downtown Donuts Brand Guidelines
- All other knowledge provided by Stack Overflow and the CS 208 Course Materials