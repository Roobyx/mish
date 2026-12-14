import type { Translation } from "../../translate.js";
import type en from "../en/launcher.js";

const launcher: Translation<typeof en> = {
  hint: "O sistema de arquivos do host está montado como somente leitura em {path}. Escolha uma unidade ou montagem, ou digite um ou mais caminhos (um por linha ou separados por vírgula). As varreduras são somente leitura.",
  mountsLegend: "Unidade / montagem no host",
  unknownFs: "sistema de arquivos desconhecido",
  systemMount: "Ponto de montagem do sistema",
  selected: "Selecionado",
  rootPaths: "Caminhos raiz",
  scan: "Varrer",
  scanning: "Varrendo…",
  crossFs:
    "Incluir outros sistemas de arquivos montados (caso contrário, para nos limites de montagem)",
  exclude: "Ignorar caminhos (globs, um por linha ou separados por vírgula)",
  starting: "Iniciando a varredura",
  startingEllipsis: "Iniciando a varredura…",
  needRoot: "Digite pelo menos um caminho raiz.",
};

export default launcher;
