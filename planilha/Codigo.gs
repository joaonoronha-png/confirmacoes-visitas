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
// Colunas que o coordenador vê. ID e Código ficam no fim, escondidas: o sistema usa para achar a visita.
const COLUNAS = [
  "Data da visita", "Hora", "Empreendimento", "Unidade", "Imobiliária", "Corretor", "Cliente",
  "Status", "Motivo", "Coordenador", "ID", "Código"
];
const COL = Object.fromEntries(COLUNAS.map((c, i) => [c, i + 1]));
const LARGURAS = {
  "Data da visita": 110, "Hora": 70, "Empreendimento": 200, "Unidade": 90, "Imobiliária": 130,
  "Corretor": 140, "Cliente": 170, "Status": 115, "Motivo": 320, "Coordenador": 130, "ID": 80, "Código": 80
};
const STATUS = ["Pendente", "Confirmado", "Negado"];

function configurar() {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName(ABA);
  // Se a aba estiver no modelo antigo, recria do zero (apaga as linhas de teste).
  if (sh && sh.getRange(1, 1, 1, COLUNAS.length).getValues()[0].join("|") !== COLUNAS.join("|")) {
    if (sh.getFilter()) sh.getFilter().remove();
    sh.showColumns(1, sh.getMaxColumns());
    sh.getRange(1, 1, sh.getMaxRows(), sh.getMaxColumns()).clearDataValidations();
    sh.clear();
  }
  if (!sh) sh = ss.insertSheet(ABA, 0);

  // Só as colunas necessárias, nada sobrando à direita
  const extras = sh.getMaxColumns() - COLUNAS.length;
  if (extras > 0) sh.deleteColumns(COLUNAS.length + 1, extras);
  if (extras < 0) sh.insertColumnsAfter(sh.getMaxColumns(), -extras);

  const linhas = sh.getMaxRows() - 1;
  const tudo = sh.getRange(1, 1, sh.getMaxRows(), COLUNAS.length);
  tudo.setFontFamily("Arial").setFontSize(11).setVerticalAlignment("middle");

  sh.getRange(1, 1, 1, COLUNAS.length).setValues([COLUNAS])
    .setFontWeight("bold").setBackground("#1a2632").setFontColor("#ffffff")
    .setHorizontalAlignment("center").setWrap(true);
  sh.setRowHeight(1, 36);
  sh.setFrozenRows(1);

  // Tudo como texto, para a planilha não transformar data e hora em outra coisa
  sh.getRange(2, 1, linhas, COLUNAS.length).setNumberFormat("@").setWrap(true);
  ["Data da visita", "Hora", "Unidade", "Status"].forEach((c) =>
    sh.getRange(2, COL[c], linhas, 1).setHorizontalAlignment("center"));
  COLUNAS.forEach((c) => sh.setColumnWidth(COL[c], LARGURAS[c]));
  sh.hideColumns(COL["ID"], 2);

  // Status: lista para escolher e cores
  const faixa = sh.getRange(2, COL["Status"], linhas, 1);
  faixa.setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(STATUS, true).build())
    .setFontWeight("bold");
  const regra = (txt, fundo, cor) => SpreadsheetApp.newConditionalFormatRule()
    .whenTextEqualTo(txt).setBackground(fundo).setFontColor(cor).setRanges([faixa]).build();
  sh.setConditionalFormatRules([
    regra("Confirmado", "#e9f5ee", "#1f7a4d"),
    regra("Negado", "#fbecea", "#a33a2c"),
    regra("Pendente", "#fff8e8", "#6b5320")
  ]);

  // Linhas zebradas e filtro
  sh.getBandings().forEach((b) => b.remove());
  sh.getRange(1, 1, sh.getMaxRows(), COLUNAS.length)
    .applyRowBanding(SpreadsheetApp.BandingTheme.LIGHT_GREY, true, false)
    .setHeaderRowColor("#1a2632");
  if (sh.getFilter()) sh.getFilter().remove();
  sh.getRange(1, 1, sh.getMaxRows(), COLUNAS.length).createFilter();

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

    if (d.acao === "criar") {
      if (!acharLinha(sh, d.id)) {
        sh.appendRow(linha({
          "Data da visita": dataBR(d.data), "Hora": d.hora, "Empreendimento": d.empreendimento,
          "Unidade": d.unidade, "Imobiliária": d.imobiliaria, "Corretor": d.corretor,
          "Cliente": d.cliente, "Status": "Pendente", "Coordenador": d.coordenador,
          "ID": d.id, "Código": d.codigo
        }));
      }
    } else if (d.acao === "responder") {
      let r = acharLinha(sh, d.id);
      if (!r) {
        // Visita criada sem planilha conectada: registra a partir dos dados do link
        const v = d.visita || {};
        sh.appendRow(linha({
          "Data da visita": dataBR(v.d), "Hora": v.h, "Empreendimento": v.e, "Unidade": v.u,
          "Imobiliária": v.bn || v.b, "Corretor": v.c, "Cliente": v.n, "ID": d.id || ""
        }));
        r = sh.getLastRow();
      }
      const confirmou = d.status === "Confirmado";
      const motivo = confirmou ? "" : [
        d.motivo,
        d.novoHorario ? "Sugere: " + d.novoHorario : "",
        d.comentario ? "Obs.: " + d.comentario : ""
      ].filter(Boolean).join(" · ");
      sh.getRange(r, COL["Status"], 1, 2).setValues([[confirmou ? "Confirmado" : "Negado", motivo]]);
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
