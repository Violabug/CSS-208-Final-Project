# CS208 Full Stack Final Project - Donut Shop Application

Names: Amanda Halverson and Kairi Townsend
Fall 2026

## Project Description

Hello, everyone! This is our final project for CS 208: a website for the donut shop 
'Downtown Donuts', using Express for page navigation and working with SQL for an 
updatable Comments page. The page can be accessed using the following instructions 
each time the program is opened in a Codespace.

## Install the Database

To set up the database, run the install_db.sh script in the setup_scripts directory. This script will install MariaDB and start the server running. You only need to run this script once per Codespace. If you are experiencing problems, please refer to the troubleshooting section before requesting assistance or rerunning the setup scripts.

./setup_scripts/install_db.sh

Use the following for questions that the script asks:
Enter current password for root (enter for none): Enter
Switch to unix_socket authentication [Y/n] n
Change the root password? [Y/n] Y
Set the password to 12345 (it doesn't show what you type) repeat
Remove anonymous users? [Y/n] Y
Disallow root login remotely? [Y/n] Y
Remove test database and access to it? [Y/n] Y
Reload privilege tables now? [Y/n] Y

## Create the Database Tables

This project uses MariaDB for persistent storage of the Customer Comments page. Create the initial tables by running the following command and entering the password:

sudo mysql -u root -p < ./setup_scripts/create_demo_table.sql

## Install Dependencies

Install the required dependencies using npm:
npm install
Run the Application
Start the application using the following command:
npm start

## Access the Application

On Codespaces, if the blue button to open in the browser doesn't pop up, you can access the application by forwarding port 3000. Open the forwarded port in your browser to view the application.


## Design Decisions

stuff

## Edge Cases

stuff

## Challenges & Learnings

stuff

## Citations
- The conceptual outlining and debugging was aided by Google Gemini and Copilot.
- The designing and color scheme was provided by the Downtown Donuts Brand Guidelines.
- All other knowledge provided by Stack Overflow and the CS 208 Course Materials.