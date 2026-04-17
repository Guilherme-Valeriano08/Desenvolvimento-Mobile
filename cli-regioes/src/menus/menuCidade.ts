import promptSync from "prompt-sync";
import {
  listarCidades,
  criarCidade,
  atualizarCidade,
  deletarCidade,
  buscarCidadePorId,
} from "../services/cidadeService";
import { listarUfs, buscarUfPorId } from "../services/ufService";

const prompt = promptSync();

export async function menuCidade(): Promise<void> {
  let continuar = true;

  while (continuar) {
    console.log("\n========== MENU CIDADE ==========");
    console.log("1 - Listar Cidades");
    console.log("2 - Criar Cidade");
    console.log("3 - Editar Cidade");
    console.log("4 - Excluir Cidade");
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
  const cidades = await listarCidades();
  if (cidades.length === 0) {
    console.log("\n⚠️  Nenhuma cidade cadastrada.");
    return;
  }
  console.log("\n--- Cidades Cadastradas ---");
  cidades.forEach((c, i) =>
    console.log(`  ${i + 1}. [${c.siglaUf}] ${c.nome}  (id: ${c.id})`)
  );
}

async function selecionarUf(): Promise<string | null> {
  const ufs = await listarUfs();
  if (ufs.length === 0) {
    console.log("❌ Nenhuma UF cadastrada. Cadastre uma UF primeiro.");
    return null;
  }
  console.log("\n--- UFs disponíveis ---");
  ufs.forEach((u, i) => console.log(`  ${i + 1}. [${u.sigla}] ${u.nome}  (id: ${u.id})`));
  const ufId = prompt("Digite o ID da UF: ");
  if (!ufId) return null;
  const uf = await buscarUfPorId(ufId);
  if (!uf) {
    console.log("❌ UF não encontrada.");
    return null;
  }
  return uf.id;
}

async function criar(): Promise<void> {
  console.log("\n--- Criar Cidade ---");
  const nome = prompt("Nome da cidade: ");
  if (!nome) {
    console.log("❌ Nome é obrigatório.");
    return;
  }

  const ufId = await selecionarUf();
  if (!ufId) return;

  const nova = await criarCidade(nome, ufId);
  console.log(`✅ Cidade criada: ${nova.nome}`);
}

async function editar(): Promise<void> {
  await listar();
  const id = prompt("\nDigite o ID da cidade a editar: ");
  if (!id) return;

  const existente = await buscarCidadePorId(id);
  if (!existente) {
    console.log("❌ Cidade não encontrada.");
    return;
  }

  console.log(`\nEditando: [${existente.siglaUf}] ${existente.nome}`);
  const nome = prompt(`Novo nome (Enter para manter "${existente.nome}"): `);

  const trocarUf = prompt("Trocar UF? (s/N): ");
  let novoUfId = existente.uf_id;
  if (trocarUf?.toLowerCase() === "s") {
    const ufId = await selecionarUf();
    if (ufId) novoUfId = ufId;
  }

  await atualizarCidade(id, nome || existente.nome, novoUfId);
  console.log("✅ Cidade atualizada com sucesso.");
}

async function excluir(): Promise<void> {
  await listar();
  const id = prompt("\nDigite o ID da cidade a excluir: ");
  if (!id) return;

  const existente = await buscarCidadePorId(id);
  if (!existente) {
    console.log("❌ Cidade não encontrada.");
    return;
  }

  const confirma = prompt(
    `⚠️  Confirmar exclusão de [${existente.siglaUf}] ${existente.nome}? (s/N): `
  );
  if (confirma?.toLowerCase() !== "s") {
    console.log("Operação cancelada.");
    return;
  }

  await deletarCidade(id);
  console.log("✅ Cidade excluída com sucesso.");
}
