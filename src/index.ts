import { menuPrincipal } from "./menu/MenuPrincipal";
import { rl } from "./utils/Readline";

async function main() {
    await menuPrincipal();
    rl.close();
}

main();