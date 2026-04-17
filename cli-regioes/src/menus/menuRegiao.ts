import promptSync from "prompt-sync";
import {
  listarRegioes,
  criarRegiao,
  atualizarRegiao,
  deletarRegiao,
  buscarRegiaoPorId,
} from "../services/regiaoService";
import { listarCidades, buscarCidadePorId } from "../services/cidadeService";

const prompt = promptSync();

export async function menuRegiao(): Promise<void> {
  let continuar = true;

  while (continuar) {
    console.log("\n========== MENU REGIÃO ==========");
    console.log("1 - Listar Regiões");
    console.log("2 - Criar Região");
    console.log("3 - Editar Região");
    console.log("4 - Excluir Região");
    console.log("0 - Voltar");
    console.log("==================================");

    const opcao = prompt("Escolha uma opção: ");

    switch (opcao) {
      case "1":
        await listar();
        break;
      case "2":
        await criar();
        break;
      case "3":
        await editar();
        break;
      case "4":
        await excluir();
        break;
      case "0":
        continuar = false;
        break;
      default:
        console.log("❌ Opção inválida.");
    }
  }
}

async function listar(): Promise<void> {
  const regioes = await listarRegioes();
  if (regioes.length === 0) {
    console.log("\n⚠️  Nenhuma região cadastrada.");
    return;
  }
  console.log("\n--- Regiões Cadastradas ---");
  regioes.forEach((r, i) =>
    console.log(
      `  ${i + 1}. ${r.siglaUf} - ${r.nomeCidade} - ${r.nome}  (id: ${r.id})`
    )
  );
}

async function selecionarCidade(): Promise<string | null> {
  const cidades = await listarCidades();
  if (cidades.length === 0) {
    console.log("❌ Nenhuma cidade cadastrada. Cadastre uma cidade primeiro.");
    return null;
  }
  console.log("\n--- Cidades disponíveis ---");
  cidades.forEach((c, i) =>
    console.log(`  ${i + 1}. [${c.siglaUf}] ${c.nome}  (id: ${c.id})`)
  );
  const cidadeId = prompt("Digite o ID da cidade: ");
  if (!cidadeId) return null;
  const cidade = await buscarCidadePorId(cidadeId);
  if (!cidade) {
    console.log("❌ Cidade não encontrada.");
    return null;
  }
  return cidade.id;
}

async function criar(): Promise<void> {
  console.log("\n--- Criar Região ---");
  const nome = prompt("Nome da região: ");
  if (!nome) {
    console.log("❌ Nome é obrigatório.");
    return;
  }

  const cidadeId = await selecionarCidade();
  if (!cidadeId) return;

  const nova = await criarRegiao(nome, cidadeId);
  console.log(`✅ Região criada: ${nova.nome}`);
}

async function editar(): Promise<void> {
  await listar();
  const id = prompt("\nDigite o ID da região a editar: ");
  if (!id) return;

  const existente = await buscarRegiaoPorId(id);
  if (!existente) {
    console.log("❌ Região não encontrada.");
    return;
  }

  console.log(
    `\nEditando: ${existente.siglaUf} - ${existente.nomeCidade} - ${existente.nome}`
  );
  const nome = prompt(`Novo nome (Enter para manter "${existente.nome}"): `);

  const trocarCidade = prompt("Trocar cidade? (s/N): ");
  let novaCidadeId = existente.cidade_id;
  if (trocarCidade?.toLowerCase() === "s") {
    const cidadeId = await selecionarCidade();
    if (cidadeId) novaCidadeId = cidadeId;
  }

  await atualizarRegiao(id, nome || existente.nome, novaCidadeId);
  console.log("✅ Região atualizada com sucesso.");
}

async function excluir(): Promise<void> {
  await listar();
  const id = prompt("\nDigite o ID da região a excluir: ");
  if (!id) return;

  const existente = await buscarRegiaoPorId(id);
  if (!existente) {
    console.log("❌ Região não encontrada.");
    return;
  }

  const confirma = prompt(
    `⚠️  Confirmar exclusão de "${existente.nome}" (${existente.siglaUf} - ${existente.nomeCidade})? (s/N): `
  );
  if (confirma?.toLowerCase() !== "s") {
    console.log("Operação cancelada.");
    return;
  }

  await deletarRegiao(id);
  console.log("✅ Região excluída com sucesso.");
}
