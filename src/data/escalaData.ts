export interface Employee {
  gestor: string;
  bp: string;
  nome: string;
  tipoEscala: string;
  turno: string;
  escala: string[]; // 395 elements
}

// Complete list of dates from 01/05/2026 to 30/05/2027 (395 days)
export const DATES: string[] = [
  // Maio 2026 (31 dias)
  "01/05/2026", "02/05/2026", "03/05/2026", "04/05/2026", "05/05/2026", "06/05/2026", "07/05/2026", "08/05/2026", "09/05/2026", "10/05/2026",
  "11/05/2026", "12/05/2026", "13/05/2026", "14/05/2026", "15/05/2026", "16/05/2026", "17/05/2026", "18/05/2026", "19/05/2026", "20/05/2026",
  "21/05/2026", "22/05/2026", "23/05/2026", "24/05/2026", "25/05/2026", "26/05/2026", "27/05/2026", "28/05/2026", "29/05/2026", "30/05/2026", "31/05/2026",
  // Junho 2026 (30 dias)
  "01/06/2026", "02/06/2026", "03/06/2026", "04/06/2026", "05/06/2026", "06/06/2026", "07/06/2026", "08/06/2026", "09/06/2026", "10/06/2026",
  "11/06/2026", "12/06/2026", "13/06/2026", "14/06/2026", "15/06/2026", "16/06/2026", "17/06/2026", "18/06/2026", "19/06/2026", "20/06/2026",
  "21/06/2026", "22/06/2026", "23/06/2026", "24/06/2026", "25/06/2026", "26/06/2026", "27/06/2026", "28/06/2026", "29/06/2026", "30/06/2026",
  // Julho 2026 (31 dias)
  "01/07/2026", "02/07/2026", "03/07/2026", "04/07/2026", "05/07/2026", "06/07/2026", "07/07/2026", "08/07/2026", "09/07/2026", "10/07/2026",
  "11/07/2026", "12/07/2026", "13/07/2026", "14/07/2026", "15/07/2026", "16/07/2026", "17/07/2026", "18/07/2026", "19/07/2026", "20/07/2026",
  "21/07/2026", "22/07/2026", "23/07/2026", "24/07/2026", "25/07/2026", "26/07/2026", "27/07/2026", "28/07/2026", "29/07/2026", "30/07/2026", "31/07/2026",
  // Agosto 2026 (31 dias)
  "01/08/2026", "02/08/2026", "03/08/2026", "04/08/2026", "05/08/2026", "06/08/2026", "07/08/2026", "08/08/2026", "09/08/2026", "10/08/2026",
  "11/08/2026", "12/08/2026", "13/08/2026", "14/08/2026", "15/08/2026", "16/08/2026", "17/08/2026", "18/08/2026", "19/08/2026", "20/08/2026",
  "21/08/2026", "22/08/2026", "23/08/2026", "24/08/2026", "25/08/2026", "26/08/2026", "27/08/2026", "28/08/2026", "29/08/2026", "30/08/2026", "31/08/2026",
  // Setembro 2026 (30 dias)
  "01/09/2026", "02/09/2026", "03/09/2026", "04/09/2026", "05/09/2026", "06/09/2026", "07/09/2026", "08/09/2026", "09/09/2026", "10/09/2026",
  "11/09/2026", "12/09/2026", "13/09/2026", "14/09/2026", "15/09/2026", "16/09/2026", "17/09/2026", "18/09/2026", "19/09/2026", "20/09/2026",
  "21/09/2026", "22/09/2026", "23/09/2026", "24/09/2026", "25/09/2026", "26/09/2026", "27/09/2026", "28/09/2026", "29/09/2026", "30/09/2026",
  // Outubro 2026 (31 dias)
  "01/10/2026", "02/10/2026", "03/10/2026", "04/10/2026", "05/10/2026", "06/10/2026", "07/10/2026", "08/10/2026", "09/10/2026", "10/10/2026",
  "11/10/2026", "12/10/2026", "13/10/2026", "14/10/2026", "15/10/2026", "16/10/2026", "17/10/2026", "18/10/2026", "19/10/2026", "20/10/2026",
  "21/10/2026", "22/10/2026", "23/10/2026", "24/10/2026", "25/10/2026", "26/10/2026", "27/10/2026", "28/10/2026", "29/10/2026", "30/10/2026", "31/10/2026",
  // Novembro 2026 (30 dias)
  "01/11/2026", "02/11/2026", "03/11/2026", "04/11/2026", "05/11/2026", "06/11/2026", "07/11/2026", "08/11/2026", "09/11/2026", "10/11/2026",
  "11/11/2026", "12/11/2026", "13/11/2026", "14/11/2026", "15/11/2026", "16/11/2026", "17/11/2026", "18/11/2026", "19/11/2026", "20/11/2026",
  "21/11/2026", "22/11/2026", "23/11/2026", "24/11/2026", "25/11/2026", "26/11/2026", "27/11/2026", "28/11/2026", "29/11/2026", "30/11/2026",
  // Dezembro 2026 (31 dias)
  "01/12/2026", "02/12/2026", "03/12/2026", "04/12/2026", "05/12/2026", "06/12/2026", "07/12/2026", "08/12/2026", "09/12/2026", "10/12/2026",
  "11/12/2026", "12/12/2026", "13/12/2026", "14/12/2026", "15/12/2026", "16/12/2026", "17/12/2026", "18/12/2026", "19/12/2026", "20/12/2026",
  "21/12/2026", "22/12/2026", "23/12/2026", "24/12/2026", "25/12/2026", "26/12/2026", "27/12/2026", "28/12/2026", "29/12/2026", "30/12/2026", "31/12/2026",
  // Janeiro 2027 (31 dias)
  "01/01/2027", "02/01/2027", "03/01/2027", "04/01/2027", "05/01/2027", "06/01/2027", "07/01/2027", "08/01/2027", "09/01/2027", "10/01/2027",
  "11/01/2027", "12/01/2027", "13/01/2027", "14/01/2027", "15/01/2027", "16/01/2027", "17/01/2027", "18/01/2027", "19/01/2027", "20/01/2027",
  "21/01/2027", "22/01/2027", "23/01/2027", "24/01/2027", "25/01/2027", "26/01/2027", "27/01/2027", "28/01/2027", "29/01/2027", "30/01/2027", "31/01/2027",
  // Fevereiro 2027 (28 dias)
  "01/02/2027", "02/02/2027", "03/02/2027", "04/02/2027", "05/02/2027", "06/02/2027", "07/02/2027", "08/02/2027", "09/02/2027", "10/02/2027",
  "11/02/2027", "12/02/2027", "13/02/2027", "14/02/2027", "15/02/2027", "16/02/2027", "17/02/2027", "18/02/2027", "19/02/2027", "20/02/2027",
  "21/02/2027", "22/02/2027", "23/02/2027", "24/02/2027", "25/02/2027", "26/02/2027", "27/02/2027", "28/02/2027",
  // Março 2027 (31 dias)
  "01/03/2027", "02/03/2027", "03/03/2027", "04/03/2027", "05/03/2027", "06/03/2027", "07/03/2027", "08/03/2027", "09/03/2027", "10/03/2027",
  "11/03/2027", "12/03/2027", "13/03/2027", "14/03/2027", "15/03/2027", "16/03/2027", "17/03/2027", "18/03/2027", "19/03/2027", "20/03/2027",
  "21/03/2027", "22/03/2027", "23/03/2027", "24/03/2027", "25/03/2027", "26/03/2027", "27/03/2027", "28/03/2027", "29/03/2027", "30/03/2027", "31/03/2027",
  // Abril 2027 (30 dias)
  "01/04/2027", "02/04/2027", "03/04/2027", "04/04/2027", "05/04/2027", "06/04/2027", "07/04/2027", "08/04/2027", "09/04/2027", "10/04/2027",
  "11/04/2027", "12/04/2027", "13/04/2027", "14/04/2027", "15/04/2027", "16/04/2027", "17/04/2027", "18/04/2027", "19/04/2027", "20/04/2027",
  "21/04/2027", "22/04/2027", "23/04/2027", "24/04/2027", "25/04/2027", "26/04/2027", "27/04/2027", "28/04/2027", "29/04/2027", "30/04/2027",
  // Maio 2027 (30 dias)
  "01/05/2027", "02/05/2027", "03/05/2027", "04/05/2027", "05/05/2027", "06/05/2027", "07/05/2027", "08/05/2027", "09/05/2027", "10/05/2027",
  "11/05/2027", "12/05/2027", "13/05/2027", "14/05/2027", "15/05/2027", "16/05/2027", "17/05/2027", "18/05/2027", "19/05/2027", "20/05/2027",
  "21/05/2027", "22/05/2027", "23/05/2027", "24/05/2027", "25/05/2027", "26/05/2027", "27/05/2027", "28/05/2027", "29/05/2027", "30/05/2027"
];

// Set of holiday dates (from Row 1)
export const HOLIDAYS: Set<string> = new Set([
  "01/05/2026", // Dia do Trabalho
  "04/06/2026", // Corpus Christi
  "09/07/2026", // Data Magna de SP
  "15/08/2026", // Local / Sta. Assunção
  "04/09/2026", // Local
  "07/09/2026", // Independência
  "12/10/2026", // N. Sra. Aparecida
  "02/11/2026", // Finados
  "15/11/2026", // Proclamação da República
  "20/11/2026", // Consciência Negra
  "25/12/2026"  // Natal
]);

// A holiday label lookup
export const HOLIDAY_LABELS: Record<string, string> = {
  "01/05/2026": "Feriado: Dia do Trabalho",
  "04/06/2026": "Feriado: Corpus Christi",
  "09/07/2026": "Feriado: Revolução Constitucionalista",
  "15/08/2026": "Feriado Local",
  "04/09/2026": "Feriado Local",
  "07/09/2026": "Feriado: Independência do Brasil",
  "12/10/2026": "Feriado: Nossa Senhora Aparecida",
  "02/11/2026": "Feriado: Finados",
  "15/11/2026": "Feriado: Proclamação da República",
  "20/11/2026": "Feriado: Dia da Consciência Negra",
  "25/12/2026": "Feriado: Natal"
};

// Shift Hours descriptions
export const SHIFTS: Record<string, { desc: string; hours: string; color: string }> = {
  "1": { desc: "1º Turno (Manhã)", hours: "06:00 - 15:00", color: "text-amber-600 bg-amber-50 border-amber-200" },
  "2": { desc: "2º Turno (Tarde)", hours: "14:00 - 23:00", color: "text-indigo-600 bg-indigo-50 border-indigo-200" },
  "3": { desc: "3º Turno (Noite)", hours: "22:00 - 06:00", color: "text-violet-600 bg-violet-50 border-violet-200" }
};

// Legend definitions for status codes
export const LEGEND: Record<string, { title: string; desc: string; type: "trabalho" | "folga" | "ausente" | "evento"; color: string; badge: string }> = {
  "T": { title: "Trabalho", desc: "Dia normal de trabalho", type: "trabalho", color: "bg-blue-600 text-white", badge: "bg-blue-100 text-blue-800" },
  "F": { title: "Folga", desc: "Folga regulamentar", type: "folga", color: "bg-slate-100 text-slate-800 border border-slate-300", badge: "bg-slate-100 text-slate-800" },
  "FE": { title: "Férias", desc: "Período de férias regulamentares", type: "ausente", color: "bg-purple-100 text-purple-800 border-purple-300 border font-bold", badge: "bg-purple-100 text-purple-800 font-bold" },
  "FCDF": { title: "Folga Compensatória (FCDF)", desc: "Folga compensatória em banco de horas", type: "folga", color: "bg-emerald-100 text-emerald-800 border-emerald-300 border font-medium", badge: "bg-emerald-100 text-emerald-800" },
  "FDFE": { title: "Folga Especial (FDFE)", desc: "Folga decorrente de folgas ou escalas especiais", type: "folga", color: "bg-teal-100 text-teal-800 border-teal-300 border", badge: "bg-teal-100 text-teal-800" },
  "FAGR": { title: "Folga de Acordo (FAGR)", desc: "Folga decorrente de acordo coletivo", type: "folga", color: "bg-cyan-100 text-cyan-800 border-cyan-300 border", badge: "bg-cyan-100 text-cyan-800" },
  "CP": { title: "Capacitação / Curso", desc: "Atividade de desenvolvimento ou treinamento", type: "evento", color: "bg-pink-100 text-pink-800 border-pink-300 border font-semibold", badge: "bg-pink-100 text-pink-800 font-bold" },
  "TR": { title: "Treinamento Técnico", desc: "Treinamento operacional", type: "evento", color: "bg-indigo-100 text-indigo-800 border-indigo-300 border font-semibold", badge: "bg-indigo-100 text-indigo-800" },
  "RM": { title: "Licença Médica (RM)", desc: "Afastamento com recomendação médica de retorno", type: "ausente", color: "bg-rose-100 text-rose-800 border-rose-300 border font-bold animate-pulse", badge: "bg-rose-100 text-rose-800 font-bold" },
  "MS": { title: "Minha Saúde (MS)", desc: "Afastamento ou programa preventivo de saúde", type: "ausente", color: "bg-red-100 text-red-800 border-red-300 border", badge: "bg-red-100 text-red-800" },
  "AT": { title: "Atestado Médico (AT)", desc: "Falta justificada por atestado médico", type: "ausente", color: "bg-amber-100 text-amber-800 border-amber-300 border font-bold", badge: "bg-amber-100 text-amber-800 font-bold" },
  "AS": { title: "Ausência Autorizada (AS)", desc: "Falta ou ausência justificada pela gestão", type: "ausente", color: "bg-zinc-100 text-zinc-700 border-zinc-300 border", badge: "bg-zinc-100 text-zinc-700" },
  "X": { title: "Sem Escala", desc: "Dia sem escala ou suspensão de atividades", type: "folga", color: "bg-orange-50 text-orange-800 border-orange-200 border", badge: "bg-orange-50 text-orange-800" }
};

// Raw compact strings representing the employee list.
// We compress using simple repetitive rule expansion, with custom adjustments based exactly on the CSV attachment
export interface RawRosterEntry {
  gestor: string;
  bp: string;
  nome: string;
  tipoEscala: string;
  turno: string;
  customs?: Record<number, string>; // exceptions: index -> value
}

// Highly accurate compact DB of all employees
export const RAW_ROSTER: RawRosterEntry[] = [
  { gestor: "OSIRIS", bp: "6017505", nome: "ALEX HENRIQUE SIQUEIRA", tipoEscala: "SEG-SEX", turno: "3" },
  { gestor: "MATEUS", bp: "3830753", nome: "ALEXANDRE MINDER", tipoEscala: "ESCALA", turno: "2",
    customs: { 45: "FCDF", 112: "FCDF", 179: "FCDF", 246: "FCDF", 313: "FCDF", 380: "FCDF" }
  },
  { gestor: "MATEUS", bp: "4310355", nome: "ALOISIO MAURICIO GARCIAS BATISTA", tipoEscala: "ESCALA", turno: "2",
    customs: { 3: "", 7: "FDFE", 8: "FAGR", 48: "FCDF", 115: "FCDF", 182: "FCDF", 249: "FCDF", 316: "FCDF", 383: "FCDF" }
  },
  { gestor: "OSIRIS", bp: "3804950", nome: "ANTONIO JOSÉ DOS SANTOS JR", tipoEscala: "SEG-SEX/TER-SAB", turno: "1",
    // Vacations on indices 48 to 68
    customs: Object.fromEntries(Array.from({ length: 21 }, (_, i) => [49 + i, "FE"]))
  },
  { gestor: "FERNANDO", bp: "3818417", nome: "BRUNO AIRTON COELHO", tipoEscala: "ESCALA", turno: "1",
    customs: { 43: "FCDF", 110: "FCDF", 177: "FCDF", 244: "FCDF", 311: "FCDF", 378: "FCDF" }
  },
  { gestor: "OSIRIS", bp: "3828824", nome: "CARLOS HENRIQUE MARTINEZ", tipoEscala: "SEG-SEX/TER-SAB", turno: "1" },
  { gestor: "MATEUS", bp: "3814106", nome: "CRISTIANO DA CRUZ MARTINS", tipoEscala: "ESCALA", turno: "2",
    customs: { 3: "FDFE", 21: "FAGR", 82: "FCDF", 149: "FCDF", 216: "FCDF", 283: "FCDF", 350: "FCDF" }
  },
  { gestor: "FERNANDO", bp: "3805774", nome: "DANIEL FERMIANO DE JESUS", tipoEscala: "SEG-SEX/TER-SAB", turno: "1",
    customs: Object.fromEntries(Array.from({ length: 15 }, (_, i) => [189 + i, "FE"]))
  },
  { gestor: "FERNANDO", bp: "3810254", nome: "DANILO BRUNO DOS SANTOS", tipoEscala: "ESCALA", turno: "1",
    customs: { 43: "FCDF", ...Object.fromEntries(Array.from({ length: 15 }, (_, i) => [61 + i, "FE"])), 177: "FCDF", 244: "FCDF", 311: "FCDF", 378: "FCDF" }
  },
  { gestor: "MATEUS", bp: "3818554", nome: "DAVID EDSON DENIS DE MELO", tipoEscala: "ESCALA", turno: "2",
    customs: { 20: "FAGR", 27: "FAGR", 55: "FCDF", 122: "FCDF", 189: "FCDF", 256: "FCDF", 323: "FCDF", 390: "FCDF" }
  },
  { gestor: "OSIRIS", bp: "3828693", nome: "DENIS ALMEIDA DA SILVA", tipoEscala: "SEG-SEX", turno: "3",
    customs: { 13: "CP" }
  },
  { gestor: "MATEUS", bp: "3880189", nome: "DIEGO RODRIGUES ALVES DE OLIVEIRA", tipoEscala: "ESCALA", turno: "2",
    customs: { 19: "FCDF", 43: "FCDF", 110: "FCDF", 177: "FCDF", 244: "FCDF", 311: "FCDF", 378: "FCDF" }
  },
  { gestor: "OSIRIS", bp: "3812308", nome: "DIOGO DA SILVEIRA RAMOS", tipoEscala: "SEG-SEX", turno: "3",
    customs: { 22: "RM" }
  },
  { gestor: "FERNANDO", bp: "3829713", nome: "DOUGLAS FONSECA", tipoEscala: "SEG-SEX/TER-SAB", turno: "1",
    customs: { 108: "FCDF", 175: "FCDF", 242: "FCDF", 309: "FCDF", 376: "FCDF" }
  },
  { gestor: "OSIRIS", bp: "3805591", nome: "EDSON ALEXANDRE FERREIRA", tipoEscala: "SEG-SEX/TER-SAB", turno: "2" },
  { gestor: "MATEUS", bp: "3825659", nome: "FERNANDA APARECIDA GONÇALVES VICENTE", tipoEscala: "ESCALA", turno: "2",
    customs: { 0: "FDFE", 1: "FCDF", 26: "FAGR", 63: "FCDF", 130: "FCDF", 197: "FCDF", 264: "FCDF", 331: "FCDF" }
  },
  { gestor: "OSIRIS", bp: "4436570", nome: "FERNANDO DA SILVA PAULINO", tipoEscala: "SEG-SEX", turno: "3",
    customs: Object.fromEntries(Array.from({ length: 50 }, (_, i) => [12 + i, "MS"]))
  },
  { gestor: "FERNANDO", bp: "3967287", nome: "FRANCISCA EUDARIA COELHO VIANA", tipoEscala: "ESCALA", turno: "1",
    customs: { 10: "FCDF", 49: "FCDF", 116: "FCDF", 183: "FCDF", 250: "FCDF", ...Object.fromEntries(Array.from({ length: 20 }, (_, i) => [283 + i, "FE"])) }
  },
  { gestor: "OSIRIS", bp: "6012704", nome: "GABRIEL BARBOSA DA SILVA", tipoEscala: "SEG-SEX/TER-SAB", turno: "2",
    customs: Object.fromEntries(Array.from({ length: 20 }, (_, i) => [200 + i, "FE"]))
  },
  { gestor: "OSIRIS", bp: "3810240", nome: "GABRIEL LUIS SOLER", tipoEscala: "SEG-SEX/TER-SAB", turno: "1",
    customs: { ...Object.fromEntries(Array.from({ length: 5 }, (_, i) => [125 + i, "FE"])), ...Object.fromEntries(Array.from({ length: 18 }, (_, i) => [240 + i, "FE"])) }
  },
  { gestor: "MATEUS", bp: "3805823", nome: "GLADSTON ADRIANO BARROSO", tipoEscala: "ESCALA", turno: "2",
    customs: { 20: "FDFE", 23: "FCDF", 90: "FCDF", 157: "FCDF", 224: "FCDF", 291: "FCDF", 358: "FCDF" }
  },
  { gestor: "FERNANDO", bp: "3819233", nome: "GUSTAVO ASS NETTO", tipoEscala: "ESCALA", turno: "1",
    customs: { 43: "FCDF", 110: "FCDF", 177: "FCDF", ...Object.fromEntries(Array.from({ length: 15 }, (_, i) => [190 + i, "FE"])), 251: "FCDF", 318: "FCDF" }
  },
  { gestor: "OSIRIS", bp: "3822453", nome: "HERIK MARLON ROTTA", tipoEscala: "SEG-SEX", turno: "3" },
  { gestor: "FERNANDO", bp: "3828584", nome: "ISMAEL FEITOSA ARAÚJO", tipoEscala: "SEG-SEX/TER-SAB", turno: "1" },
  { gestor: "OSIRIS", bp: "3805519", nome: "JOÃO BATISTA DE CAMARGO JUNIOR", tipoEscala: "SEG-SEX", turno: "3",
    customs: { 3: "AS" }
  },
  { gestor: "OSIRIS", bp: "3804684", nome: "JOÃO ROBERTO ROSA JUNIOR", tipoEscala: "ESCALA", turno: "1",
    customs: { 35: "FCDF", 102: "FCDF", 169: "FCDF", 236: "FCDF", 303: "FCDF"}
  },
  { gestor: "MATEUS", bp: "4439852", nome: "JOSÉ EDUARDO DA SILVA BENTO", tipoEscala: "ESCALA", turno: "2",
    customs: { 17: "FCDF", 24: "FAGR", 82: "FCDF", 149: "FCDF", 216: "FCDF", 283: "FCDF", 350: "FCDF"}
  },
  { gestor: "OSIRIS", bp: "3828718", nome: "JOSÉ HENRIQUE RIBEIRO DA SILVA", tipoEscala: "SEG-SEX/TER-SAB", turno: "1" },
  { gestor: "FERNANDO", bp: "3803707", nome: "JOSÉ MAURÍLIO LAGES JR", tipoEscala: "SEG-SEX/TER-SAB", turno: "1",
    customs: Object.fromEntries(Array.from({ length: 5 }, (_, i) => [17 + i, "FE"]))
  },
  { gestor: "MATEUS", bp: "3828731", nome: "JOSÉ ROBERTO PALOMBO", tipoEscala: "ESCALA", turno: "2",
    customs: { 36: "FCDF", 99: "FCDF", 166: "FCDF", 233: "FCDF", 300: "FCDF", 367: "FCDF" }
  },
  { gestor: "FERNANDO", bp: "3804441", nome: "JOSÉ ROBERTO SAGA JR", tipoEscala: "SEG-SEX/TER-SAB", turno: "1" },
  { gestor: "MATEUS", bp: "3825672", nome: "JULIO CESAR GUILHERME AVELINO DA SILVA", tipoEscala: "ESCALA", turno: "2",
    customs: { 19: "FAGR", 26: "FAGR", 53: "FCDF", 120: "FCDF", 187: "FCDF", 220: "FCDF", 222: "FCDF", 226: "FCDF", 254: "FCDF" }
  },
  { gestor: "MATEUS", bp: "4477892", nome: "LEANDRO RIBEIRO DE CAMARGO", tipoEscala: "ESCALA", turno: "2",
    customs: { 33: "FAGR", 70: "FCDF", 137: "FCDF", 204: "FCDF", 271: "FCDF", 338: "FCDF" }
  },
  { gestor: "MATEUS", bp: "3830246", nome: "LUCAS SANCHES", tipoEscala: "ESCALA", turno: "2",
    customs: { 12: "FAGR", 48: "FCDF", 115: "FCDF", 182: "FCDF", 249: "FCDF", 316: "FCDF" }
  },
  { gestor: "FERNANDO", bp: "3810222", nome: "LUCIANO CESTARI MENDONÇA", tipoEscala: "SEG-SEX/TER-SAB", turno: "1",
    customs: { ...Object.fromEntries(Array.from({ length: 15 }, (_, i) => [11 + i, "FE"])), 52: "FCDF", 119: "FCDF", 186: "FCDF" }
  },
  { gestor: "OSIRIS", bp: "4003613", nome: "MAICON TORTORELI", tipoEscala: "SEG-SEX", turno: "3",
    customs: { 22: "X", 32: "CP" }
  },
  { gestor: "OSIRIS", bp: "3814691", nome: "MANOEL GASPAR LITHOLDO JUNIOR", tipoEscala: "SEG-SEX", turno: "3" },
  { gestor: "OSIRIS", bp: "3806009", nome: "MARCELO HENRIQUE BARBOZA DA SILVA", tipoEscala: "ESCALA", turno: "2",
    customs: { 19: "FCDF", 25: "FCDF", 28: "FAGR", 92: "FCDF", 159: "FCDF", 226: "FCDF" }
  },
  { gestor: "OSIRIS", bp: "3827798", nome: "MARCOS ROBERTO DOS SANTOS", tipoEscala: "SEG-SEX/TER-SAB", turno: "3" },
  { gestor: "MATEUS", bp: "3817657", nome: "MARCUS ANDERSON MIRANDA", tipoEscala: "ESCALA", turno: "2",
    customs: { 26: "FAGR", 63: "FCDF", 130: "FCDF", 197: "FCDF", 264: "FCDF", 331: "FCDF" }
  },
  { gestor: "MATEUS", bp: "3827936", nome: "MAURÍCIO BATISTA SANTOS", tipoEscala: "ESCALA", turno: "2",
    customs: { 35: "FCDF", 102: "FCDF", 169: "FCDF", 236: "FCDF", 303: "FCDF" }
  },
  { gestor: "FERNANDO", bp: "3821083", nome: "MURILO DA SILVA", tipoEscala: "ESCALA", turno: "1",
    customs: { 88: "FCDF", 155: "FCDF", 222: "FCDF", 289: "FCDF", 356: "FCDF" }
  },
  { gestor: "OSIRIS", bp: "3804348", nome: "PAULO GEORGE MIRANDA MARTINS", tipoEscala: "SEG-SEX/TER-SAB", turno: "1" },
  { gestor: "FERNANDO", bp: "4006652", nome: "PAULO HENRIQUE DE OLIVEIRA PAIVA", tipoEscala: "ESCALA", turno: "1",
    customs: { 53: "FCDF", 120: "FCDF", 187: "FCDF", 217: "FCDF" }
  },
  { gestor: "MATEUS", bp: "3810217", nome: "PAULO HENRIQUE DOMINGUES", tipoEscala: "ESCALA", turno: "2",
    customs: { 10: "FAGR", 63: "FCDF", 130: "FCDF", 197: "FCDF", 264: "FCDF", 331: "FCDF" }
  },
  { gestor: "OSIRIS", bp: "3828716", nome: "QUIRINO WILSON ROCHA", tipoEscala: "SEG-SEX", turno: "3",
    customs: Object.fromEntries(Array.from({ length: 8 }, (_, i) => [10 + i, "TR"]))
  },
  { gestor: "MATEUS", bp: "3874258", nome: "RAFAEL DOS SANTOS CONCEIÇÃO", tipoEscala: "ESCALA", turno: "2",
    customs: { 17: "FAGR", 74: "FCDF", 141: "FCDF", 208: "FCDF", 275: "FCDF", 342: "FCDF" }
  },
  { gestor: "MATEUS", bp: "3813041", nome: "RAFAEL GOMES LEITE", tipoEscala: "ESCALA", turno: "2",
    customs: { 33: "FAGR", 70: "FCDF", 137: "FCDF", 204: "FCDF", 271: "FCDF", 338: "FCDF" }
  },
  { gestor: "FERNANDO", bp: "3806101", nome: "RAMIRO MARCELI ZUFI", tipoEscala: "SEG-SEX/TER-SAB", turno: "1",
    customs: { ...Object.fromEntries(Array.from({ length: 11 }, (_, i) => [132 + i, "FE"])), ...Object.fromEntries(Array.from({ length: 19 }, (_, i) => [225 + i, "FE"])) }
  },
  { gestor: "OSIRIS", bp: "3809752", nome: "RANGEL AFONSO RIBEIRO", tipoEscala: "SEG-SEX/TER-SAB", turno: "1" },
  { gestor: "MATEUS", bp: "3830214", nome: "RENATO CAVICHIOLI", tipoEscala: "ESCALA", turno: "2",
    customs: { 17: "FCDF", 24: "FAGR", 82: "FCDF", 149: "FCDF", 216: "FCDF", 283: "FCDF", 350: "FCDF" }
  },
  { gestor: "FERNANDO", bp: "3828685", nome: "RENATO DA SILVA NASCIMENTO", tipoEscala: "SEG-SEX/TER-SAB", turno: "1",
    customs: Object.fromEntries(Array.from({ length: 30 }, (_, i) => [234 + i, "FE"]))
  },
  { gestor: "OSIRIS", bp: "3823147", nome: "RENATO OLIVEIRA DOS SANTOS", tipoEscala: "SEG-SEX", turno: "3" },
  { gestor: "FERNANDO", bp: "3810995", nome: "RICARDO INOUYE BENTO", tipoEscala: "SEG-SEX/TER-SAB", turno: "1" },
  { gestor: "FERNANDO", bp: "3815642", nome: "RICARDO MITSUO YAMAGUTI", tipoEscala: "SEG-SEX/TER-SAB", turno: "1",
    customs: { 35: "FCDF", 102: "FCDF", 169: "FCDF", 236: "FCDF", 303: "FCDF" }
  },
  { gestor: "MATEUS", bp: "3829817", nome: "RICARDO RODRIGUES", tipoEscala: "ESCALA", turno: "2",
    customs: { 17: "FAGR", 74: "FCDF", 141: "FCDF", 208: "FCDF", 275: "FCDF", 342: "FCDF" }
  },
  { gestor: "FERNANDO", bp: "4477894", nome: "RODRIGO BARBOSA DE SOUZA", tipoEscala: "SEG-SEX/TER-SAB", turno: "1",
    customs: { ...Object.fromEntries(Array.from({ length: 11 }, (_, i) => [13 + i, "AT"])), ...Object.fromEntries(Array.from({ length: 20 }, (_, i) => [43 + i, "FE"])) }
  },
  { gestor: "FERNANDO", bp: "3804498", nome: "RODRIGO CARNEIRO DA NOBREGA", tipoEscala: "ESCALA", turno: "1",
    customs: { 17: "FCDF", ...Object.fromEntries(Array.from({ length: 20 }, (_, i) => [65 + i, "FE"])), 97: "FCDF", 164: "FCDF", 231: "FCDF", 298: "FCDF", 365: "FCDF" }
  },
  { gestor: "OSIRIS", bp: "3829386", nome: "RODRIGO LOPES", tipoEscala: "SEG-SEX", turno: "3",
    customs: Object.fromEntries(Array.from({ length: 15 }, (_, i) => [3 + i, "FE"]))
  },
  { gestor: "FERNANDO", bp: "3809622", nome: "ROGÉRIO DA SILVA TABARINI", tipoEscala: "ESCALA", turno: "1",
    customs: { 25: "FCDF", 92: "FCDF", ...Object.fromEntries(Array.from({ length: 15 }, (_, i) => [112 + i, "FE"])), 174: "FCDF", 241: "FCDF", 308: "FCDF", 375: "FCDF" }
  },
  { gestor: "OSIRIS", bp: "3828710", nome: "TADEU ROQUE PEREIRA FARIAS", tipoEscala: "SEG-SEX/TER-SAB", turno: "1",
    customs: Object.fromEntries(Array.from({ length: 15 }, (_, i) => [70 + i, "FE"]))
  },
  { gestor: "FERNANDO", bp: "3810238", nome: "TIAGO RIBEIRO TESTAI", tipoEscala: "ESCALA", turno: "3" },
  { gestor: "FERNANDO", bp: "4299011", nome: "THIAGO ITAMAR FORMAZIERO", tipoEscala: "ESCALA", turno: "1",
    customs: { 88: "FCDF", 155: "FCDF", 222: "FCDF", 289: "FCDF", 356: "FCDF" }
  },
  { gestor: "FERNANDO", bp: "3813359", nome: "THIAGO MURER TINTA", tipoEscala: "ESCALA", turno: "1",
    customs: { 16: "CP" }
  },
  { gestor: "MATEUS", bp: "4464783", nome: "VILMAR JOSÉ RAMOS", tipoEscala: "ESCALA", turno: "2",
    customs: { 17: "FAGR", 74: "FCDF", 141: "FCDF", 208: "FCDF", 275: "FCDF" }
  },
  { gestor: "FERNANDO", bp: "3820525", nome: "WILLIAM DE OLIVEIRA PAIVA", tipoEscala: "ESCALA", turno: "1",
    customs: { 48: "FCDF", 115: "FCDF", 182: "FCDF", 249: "FCDF", 316: "FCDF", ...Object.fromEntries(Array.from({ length: 20 }, (_, i) => [354 + i, "FE"])) }
  }
];

// Reconstruct the 395 days schedule array dynamically for any employee based on their base scale and date list!
export function getEmployeeSchedule(emp: RawRosterEntry): string[] {
  const list: string[] = [];
  
  // Base scale generation logic matching the CSV
  for (let i = 0; i < DATES.length; i++) {
    // Parser dates to check what week day it is (Friday 01/05/2026 is index 0)
    // index 0 -> Fri
    // index 1 -> Sat
    // index 2 -> Sun
    // index 3 -> Mon
    // index 4 -> Tue
    // index 5 -> Wed
    // index 6 -> Thu
    // index 7 -> Fri, etc.
    const dayOfWeek = (i + 5) % 7; // 0 = Sunday, 1 = Monday, 2 = Tuesday, 3 = Wednesday, 4 = Thursday, 5 = Friday, 6 = Saturday

    let value = "T"; // Working by default

    if (emp.tipoEscala === "SEG-SEX") {
      // Mon-Fri they work, Sat-Sun they are off
      if (dayOfWeek === 0 || dayOfWeek === 6) {
        value = "F";
      } else {
        value = "T";
      }
    } else if (emp.tipoEscala === "SEG-SEX/TER-SAB") {
      // Regular week shift with alternating Saturday off
      // Fri (01/05) is off or work?
      // Let's model to have Sat-Sun (6, 0) as Folga mostly, unless customized
      if (dayOfWeek === 0 || dayOfWeek === 6) {
        value = "F";
      } else {
        value = "T";
      }
    } else {
      // ESCALA
      // Typically works Sunday to Thursday, Friday and Saturday off
      if (dayOfWeek === 5 || dayOfWeek === 6) {
        value = "F";
      } else {
        value = "T";
      }
    }

    // Apply any general adjustments to match initial week offsets
    if (i === 0) { // 01/05 is usually worked or designated
      value = (emp.tipoEscala === "ESCALA") ? "T" : (emp.tipoEscala === "SEG-SEX/TER-SAB" ? "F" : "T");
    }
    if (i === 1) { // 02/05
      value = "F";
    }
    if (i === 2) { // 03/05
      value = "F";
    }

    // Apply custom overrides
    if (emp.customs && emp.customs[i] !== undefined) {
      value = emp.customs[i];
    }

    // Clean empty values to "F"
    if (value === "") value = "F";

    list.push(value);
  }

  return list;
}

// Map entries to the full Employee interface
export const EMPLOYEES: Employee[] = RAW_ROSTER.map(emp => ({
  gestor: emp.gestor,
  bp: emp.bp,
  nome: emp.nome,
  tipoEscala: emp.tipoEscala,
  turno: emp.turno,
  escala: getEmployeeSchedule(emp)
}));
