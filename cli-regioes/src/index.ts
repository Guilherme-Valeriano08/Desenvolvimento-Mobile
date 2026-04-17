import promptSync from "prompt-sync";
import { initDb } from "./db/database";
import { menuUf } from "./menus/menuUf";
import { menuCidade } from "./menus/menuCidade";
import { menuRegiao } from "./menus/menuRegiao";
import { exibirListagemGeral } from "./menus/listagem";

const prompt = promptSync();

async function main(): Promise<void> {
  await initDb();

  console.log("\n╔══════════════════════════════════╗");
  console.log("║   SISTEMA DE REGIÕES - CLI       ║");
  console.log("╚══════════════════════════════════╝");

  let continuar = true;

  while (continuar) {
    console.log("\n========== MENU PRINCIPAL ==========");
    console.log("1 - Gerenciar UFs");
    console.log("2 - Gerenciar Cidades");
    console.log("3 - Gerenciar Regiões");
    console.log("4 - Listagem Geral");
    console.log("0 - Sair");
    console.log("=====================================");

    const opcao = prompt("Escolha uma opção: ");

    switch (opcao) {
      case "1":
        await menuUf();
        break;
      case "2":
        await menuCidade();
        break;
      case "3":
        await menuRegiao();
        break;
      case "4":
        await exibirListagemGeral();
        break;
      case "0":
        continuar = false;
        console.log("\nAté logo! 👋\n");
        break;
      default:
        console.log("❌ Opção inválida.");
    }
  }
}

main().catch((err) => {
  console.error("Erro fatal:", err);
  process.exit(1);
});
