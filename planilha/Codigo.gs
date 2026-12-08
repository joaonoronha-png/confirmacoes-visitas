/**
 * Confirmação de visitas · Avanço Realizações
 * Script da planilha: recebe as visitas criadas pelo coordenador e as respostas dos clientes.
 *
 * Como instalar (uma vez só):
 * 1. Crie uma planilha no Google Sheets.
 * 2. Menu Extensões → Apps Script. Apague o que tiver e cole este arquivo inteiro. Salve.
 * 3. No topo, escolha a função "configurar" e clique em Executar. Autorize quando o Google pedir.
 * 4. Implantar → Nova implantação → tipo "App da Web".
 *    Executar como: Eu. Quem pode acessar: Qualquer pessoa. Implantar.
 * 5. Copie a URL do App da Web (termina em /exec) e coloque em assets/config.js, no SCRIPT_URL.
 */

const ABA = "Visitas";
const COLUNAS = [
  "ID", "Criado em", "Coordenador", "Data da visita", "Hora", "Empreendimento", "Unidade", "Local",
  "Imobiliária", "Corretor", "WhatsApp corretor", "Cliente", "WhatsApp cliente",
  "Status", "Motivo", "Sugestão de novo horário", "Comentário do cliente", "Respondido em", "Link", "Código"
];
const COL = Object.fromEntries(COLUNAS.map((c, i) => [c, i + 1]));

function configurar() {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName(ABA);
  if (!sh) sh = ss.insertSheet(ABA, 0);
  sh.getRange(1, 1, 1, COLUNAS.length).setValues([COLUNAS])
    .setFontWeight("bold").setBackground("#1a2632").setFontColor("#ffffff");
  sh.setFrozenRows(1);
  sh.getRange(2, COL["ID"], sh.getMaxRows() - 1, 1).setNumberFormat("@");
  ["WhatsApp corretor", "WhatsApp cliente"].forEach((c) => sh.getRange(2, COL[c], sh.getMaxRows() - 1, 1).setNumberFormat("@"));
  sh.setColumnWidths(1, COLUNAS.length, 140);
  sh.setColumnWidth(COL["Link"], 260);
  sh.hideColumns(COL["Código"]);

  // Cores do status
  const faixa = sh.getRange(2, COL["Status"], sh.getMaxRows() - 1, 1);
  const regra = (txt, fundo, cor) => SpreadsheetApp.newConditionalFormatRule()
    .whenTextEqualTo(txt).setBackground(fundo).setFontColor(cor).setRanges([faixa]).build();
  sh.setConditionalFormatRules([
    regra("Confirmado", "#e9f5ee", "#1f7a4d"),
    regra("Não vai", "#fbecea", "#a33a2c"),
    regra("Pendente", "#fff8e8", "#6b5320")
  ]);
  if (sh.getFilter() == null) sh.getRange(1, 1, sh.getMaxRows(), COLUNAS.length).createFilter();

  const padrao = ss.getSheetByName("Página1") || ss.getSheetByName("Sheet1");
  if (padrao && padrao.getLastRow() === 0 && ss.getSheets().length > 1) ss.deleteSheet(padrao);
}

// Link curto (?id=): a página do cliente busca aqui os dados da visita.
function doGet(e) {
  const id = e && e.parameter && e.parameter.id;
  if (!id) return json({ ok: true });
  const sh = SpreadsheetApp.getActive().getSheetByName(ABA);
  const r = sh ? acharLinha(sh, id) : 0;
  if (!r) return json({ ok: false, erro: "não encontrada" });
  return json({ ok: true, codigo: String(sh.getRange(r, COL["Código"]).getValue()) });
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const d = JSON.parse(e.postData.contents || "{}");
    const sh = SpreadsheetApp.getActive().getSheetByName(ABA);
    if (!sh) throw new Error("Rode a função configurar primeiro.");
    const agora = new Date();

    if (d.acao === "criar") {
      if (!acharLinha(sh, d.id)) {
        sh.appendRow(linha({
          "ID": d.id, "Criado em": agora, "Coordenador": d.coordenador,
          "Data da visita": dataBR(d.data), "Hora": d.hora, "Empreendimento": d.empreendimento,
          "Unidade": d.unidade, "Local": d.local, "Imobiliária": d.imobiliaria, "Corretor": d.corretor,
          "WhatsApp corretor": d.whatsCorretor, "Cliente": d.cliente, "WhatsApp cliente": d.whatsCliente,
          "Status": "Pendente", "Link": d.link, "Código": d.codigo
        }));
      }
    } else if (d.acao === "responder") {
      let r = acharLinha(sh, d.id);
      if (!r) {
        // Visita criada sem planilha conectada: registra a partir dos dados do link
        const v = d.visita || {};
        sh.appendRow(linha({
          "ID": d.id || "", "Criado em": agora, "Data da visita": dataBR(v.d), "Hora": v.h,
          "Empreendimento": v.e, "Unidade": v.u, "Local": v.l, "Imobiliária": v.bn || v.b,
          "Corretor": v.c, "WhatsApp corretor": v.w, "Cliente": v.n
        }));
        r = sh.getLastRow();
      }
      sh.getRange(r, COL["Status"], 1, 5).setValues([[
        d.status, d.motivo || "", d.novoHorario || "", d.comentario || "", agora
      ]]);
    }
    return json({ ok: true, id: d.id });
  } catch (err) {
    return json({ ok: false, erro: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function linha(obj) {
  return COLUNAS.map((c) => (obj[c] === undefined || obj[c] === null ? "" : obj[c]));
}

function acharLinha(sh, id) {
  if (!id || sh.getLastRow() < 2) return 0;
  const ids = sh.getRange(2, COL["ID"], sh.getLastRow() - 1, 1).getValues();
  for (let i = ids.length - 1; i >= 0; i--) if (String(ids[i][0]) === String(id)) return i + 2;
  return 0;
}

function dataBR(iso) {
  if (!iso) return "";
  const p = String(iso).split("-");
  return p.length === 3 ? `${p[2]}/${p[1]}/${p[0]}` : iso;
}
