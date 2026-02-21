import { startREPL } from "./repl.js";
import { initState } from "./state.js";
import { getCommands } from "./commands.js";

function main() {
  const state = initState();
  state.commands = getCommands();
  startREPL(state);
}

main();

