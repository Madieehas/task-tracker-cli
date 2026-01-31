# Task Tracker CLI

Command Line Interface Task Tracker

The application runs using Node.js and is executed from the terminal
(Git Bash). Development and editing were done using WebStorm.

## Structure of the project
task-tracker-cli
│── index.js
│── README.md
│
├── src
│   ├── taskService.js
│   └── taskRepository.js
│
└── data
└── tasks.json

## Project description
- User can add, list, update & delete tasks from terminal.
- Each task has an ID, description, status, and priority
- Tasks are stored locally in a JSON file
- Data persists between runs

## Listing the task
node index.js "Buy milk" --priority high

## Mark done
node index.js done 1

## Delete task
node index.js delete 1

## Notes
Priority can best to low, medium, high
Default priority is medium when not specified
task saved in data/tasks.json
