import { listarRegioes } from "../services/regiaoService";

export async function exibirListagemGeral(): Promise<void> {
  const regioes = await listarRegioes();

  console.log("\n========== LISTAGEM GERAL ==========");
  console.log("  UF - Cidade - Região\n");

  if (regioes.length === 0) {
    console.log("  (nenhum registro encontrado)");
  } else {
    regioes.forEach((r) => {
      console.log(`  ${r.siglaUf} - ${r.nomeCidade} - ${r.nome}`);
    });
  }

  console.log("=====================================");
}
