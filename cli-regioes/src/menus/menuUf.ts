import promptSync from "prompt-sync";
import {
  listarUfs,
  criarUf,
  atualizarUf,
  deletarUf,
  buscarUfPorId,
} from "../services/ufService";

const prompt = promptSync();

export async function menuUf(): Promise<void> {
  let continuar = true;

  while (continuar) {
    console.log("\n========== MENU UF ==========");
    console.log("1 - Listar UFs");
    console.log("2 - Criar UF");
    console.log("3 - Editar UF");
    console.log("4 - Excluir UF");
    console.log("0 - Voltar");
    console.log("=============================");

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
  const ufs = await listarUfs();
  if (ufs.length === 0) {
    console.log("\n⚠️  Nenhuma UF cadastrada.");
    return;
  }
  console.log("\n--- UFs Cadastradas ---");
  ufs.forEach((u, i) =>
    console.log(`  ${i + 1}. [${u.sigla}] ${u.nome}  (id: ${u.id})`)
  );
}

async function criar(): Promise<void> {
  console.log("\n--- Criar UF ---");
  const nome = prompt("Nome da UF: ");
  const sigla = prompt("Sigla (ex: DF): ");

  if (!nome || !sigla) {
    console.log("❌ Nome e sigla são obrigatórios.");
    return;
  }

  const nova = await criarUf(nome, sigla);
  console.log(`✅ UF criada: [${nova.sigla}] ${nova.nome}`);
}

async function editar(): Promise<void> {
  await listar();
  const id = prompt("\nDigite o ID da UF a editar: ");
  if (!id) return;

  const existente = await buscarUfPorId(id);
  if (!existente) {
    console.log("❌ UF não encontrada.");
    return;
  }

  console.log(`\nEditando: [${existente.sigla}] ${existente.nome}`);
  const nome = prompt(`Novo nome (Enter para manter "${existente.nome}"): `);
  const sigla = prompt(`Nova sigla (Enter para manter "${existente.sigla}"): `);

  await atualizarUf(
    id,
    nome || existente.nome,
    sigla || existente.sigla
  );
  console.log("✅ UF atualizada com sucesso.");
}

async function excluir(): Promise<void> {
  await listar();
  const id = prompt("\nDigite o ID da UF a excluir: ");
  if (!id) return;

  const existente = await buscarUfPorId(id);
  if (!existente) {
    console.log("❌ UF não encontrada.");
    return;
  }

  const confirma = prompt(
    `⚠️  Confirmar exclusão de [${existente.sigla}] ${existente.nome}? (s/N): `
  );
  if (confirma?.toLowerCase() !== "s") {
    console.log("Operação cancelada.");
    return;
  }

  await deletarUf(id);
  console.log("✅ UF excluída com sucesso.");
}
