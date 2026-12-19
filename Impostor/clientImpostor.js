const supabaseJs = require("@supabase/supabase-js");

const SBURL = "https://kjcloyiojqdzbvldphos.supabase.co";
const SBKEY = "sb_publishable_zSBzZ57OSjqLs0EWEHZisA_31I4CG9E";

const supabase = supabaseJs.createClient(SBURL, SBKEY);

const ImpostorChannel = supabase.channel("Impostors");
// client: Send our name on the channel (Davin)
// server: Informs everyone that "Davin joined"

const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let plrName;
// Davin > 
function print(message) {
    readline.clearLine(process.stdout, 0);   // erase the current prompt line
    readline.cursorTo(process.stdout, 0);    // move cursor to the start
    console.log(message);                    // print the message
    rl.prompt(true);                         // redraw prompt + what they'd typed
};
// The admin should be able to send the /startGame event
// Others should not

ImpostorChannel.subscribe(async (status, error) => {
    if (status === "SUBSCRIBED") {
        console.log("You have joined the game!");
        ImpostorChannel.on('broadcast', { event: "NoticeEvent" }, async (payload) => {
            messageArray.push(payload.payload);
            printAllMessages();
        });
        rl.question('Please enter a name here > ', async (name) => {
            await sendJoinedEvent(name);
            plrName = name;
            askMessage();
            rl.question('uuuuuuuuuuuuhhhhh idk just start the game > ', async (command) => {
                if (command == "/startGame") {
                    // I think we should setup the chat system first, from Chat.js
                } else {
                    console.log("You Cannot Send Messages Before The Game Starts");
                };
            });
        });
    } else {
        console.log(error);
        console.log("An Error Has Occurred! Please Read Above!");
    };
});

async function sendJoinedEvent(nameOfPlr) {
    await ImpostorChannel.send({
        type: "broadcast",
        event: "JoinedEvent",
        payload: { name: nameOfPlr }
    });
};

const messageArray = [];

function printAllMessages() {
    // console -> two things 1. what we have console.logged
    // 2. The prompt we gave through the question function
    console.clear(); // Removes the prompt text, but the prompt is active
    for (let Text of messageArray) {
        console.log(Text);
    };
    rl.prompt(true); // Bring back the active prompt's text
};

function askMessage() {
    rl.question(plrName + ' > ', async (message) => {
        messageArray.push(plrName + " : " + message);
        printAllMessages();
        askMessage();
    });
};