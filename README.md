# Getting Started with 2048 

This is the actual game of 2048, just run and play it by using keyboard "Arrow Up", "Arrow Down", "Arrow Left" or "Arrow Right".

### Step 1
### `npm install`
This is to install all the required packages stated in package.json for this project.

### Step 2
### `npm start`
Once installed, you can use this command to run the website locally. 
The default part is 3000 in localhost i.e. http://localhost:3000

## Ideas
- This game is entirely on frontend to avoid latency
- JS functions are well separated into 2 parts - React related and non React related. The helper.js with game definitions are later directly translated into python and used as model training purpose.
- I didn't build the suggestion due to limited time, but I have tried to create a Reinforcement Learning model to teach the bot how to play. I believe this is the only way a bot can give useful suggestion (instead of asking GPT or any other way round). Please check the python notebook attached
