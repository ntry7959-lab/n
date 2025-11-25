// case.js (clean version)
module.exports = async function handleCommand(command, args, client, message) {

    switch (command.toLowerCase()) {

        case "forclose":
            require("./system/forclose.js")(client, message, args);
            break;

        // add your other commands here
        case "help":
            require("./system/help.js")(client, message, args);
            break;

        default:
            message.reply("Unknown command.");
    }
}
