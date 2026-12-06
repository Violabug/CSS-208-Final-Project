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
- The views/reviews.pug uses section.comment elements for both server-rendered and dynamically appended comments so existing comment styles apply uniformly.
### 
- As inspired by other modern websites, we used a common header featuring the logo and navigation bar as the main pinaccle of our website's design.
###
- 

## Edge Cases

stuff

## Challenges & Learnings

stuff

## Citations
- The conceptual outlining and debugging was aided by Google Gemini and Copilot.
- The designing and color scheme was provided by the Downtown Donuts Brand Guidelines.
- All other knowledge provided by Stack Overflow and the CS 208 Course Materials.