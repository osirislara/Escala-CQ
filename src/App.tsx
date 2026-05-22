import React, { useState, useMemo } from 'react';
import { jsPDF } from 'jspdf';
import { 
  Calendar as CalendarIcon, 
  Search, 
  Users, 
  User, 
  Clock, 
  List, 
  Grid, 
  Filter, 
  CheckCircle, 
  AlertCircle, 
  LogOut, 
  Printer, 
  Download, 
  Shuffle, 
  ArrowRight, 
  Info, 
  Briefcase, 
  FileText, 
  ShieldCheck, 
  ChevronLeft, 
  ChevronRight,
  Sparkles,
  Award
} from 'lucide-react';
import { EMPLOYEES, DATES, HOLIDAYS, HOLIDAY_LABELS, SHIFTS, LEGEND, Employee } from './data/escalaData';

export default function App() {
  // Current logged in state: null means welcome screen
  // If set, it's either an Employee object or we can support a special manager portal if we choose Osiris/Mateus/Fernando.
  const [currentUser, setCurrentUser] = useState<Employee | null>(
    // Default to ALEX HENRIQUE SIQUEIRA as an initial user so they immediately see a polished setup, but can swap
    EMPLOYEES.find(e => e.nome === "ALEX HENRIQUE SIQUEIRA") || EMPLOYEES[0]
  );
  
  // Tab view inside the main panel: "escala" (Calendar/List), "colegas" (Team members/shifts sharing), "gestor" (Manager view)
  const [activeTab, setActiveTab] = useState<"escala" | "colegas" | "gestor">("escala");
  
  // Visual layout for calendar: "grid" (traditional monthly calendar) or "list" (table view with search and filters)
  const [layoutMode, setLayoutMode] = useState<"grid" | "list">("grid");

  // Search filter for list of employees on onboarding / dropdown
  const [searchTerm, setSearchTerm] = useState("");
  
  // Selected month-year for scale navigation (format: "MM/YYYY")
  // Initialized to "05/2026" (Maio 2026) which is the start of the dataset
  const [selectedMonthYear, setSelectedMonthYear] = useState("05/2026");

  // Filter scales on list view ("all", "work", "off", "vacation")
  const [statusFilter, setStatusFilter] = useState("all");

  // Hover state of legend codes to display simple details
  const [hoveredLegend, setHoveredLegend] = useState<string | null>(null);

  // Simulated state for custom filter inside manager panel
  const [managerSearch, setManagerSearch] = useState("");
  const [managerDayFilter, setManagerDayFilter] = useState<string>("01/05/2026");
  const [managerSubTab, setManagerSubTab] = useState<"cadastro" | "analise">("analise");

  // List of all unique Month-Year strings in dataset
  const availableMonths = useMemo(() => {
    const set = new Set<string>();
    DATES.forEach(date => {
      const parts = date.split("/");
      set.add(`${parts[1]}/${parts[2]}`);
    });
    return Array.from(set); // E.g., ["05/2026", "06/2026", ..., "05/2027"]
  }, []);

  // Format month to full Brazilian Portuguese name for UI header
  const formatMonthName = (monthYearStr: string) => {
    const [month, year] = monthYearStr.split("/");
    const names: Record<string, string> = {
      "01": "Janeiro", "02": "Fevereiro", "03": "Março", "04": "Abril", "05": "Maio", "06": "Junho",
      "07": "Julho", "08": "Agosto", "09": "Setembro", "10": "Outubro", "11": "Novembro", "12": "Dezembro"
    };
    return `${names[month]}, ${year}`;
  };

  // Switch to next or previous month easily
  const handleNavMonth = (dir: "prev" | "next") => {
    const currIdx = availableMonths.indexOf(selectedMonthYear);
    if (dir === "prev" && currIdx > 0) {
      setSelectedMonthYear(availableMonths[currIdx - 1]);
    } else if (dir === "next" && currIdx < availableMonths.length - 1) {
      setSelectedMonthYear(availableMonths[currIdx + 1]);
    }
  };

  // Retrieve current active user's days belonging to the selected month only
  const currentUserMonthDays = useMemo(() => {
    if (!currentUser) return [];
    
    return DATES.map((date, index) => {
      const parts = date.split("/");
      const monthYear = `${parts[1]}/${parts[2]}`;
      return {
        date,
        index,
        day: parts[0],
        monthYear,
        statusCode: currentUser.escala[index] || "F",
        isHoliday: HOLIDAYS.has(date)
      };
    }).filter(d => d.monthYear === selectedMonthYear);
  }, [currentUser, selectedMonthYear]);

  // Aggregate stats for the current month
  const monthStats = useMemo(() => {
    const stats = {
      trabaloCount: 0,
      folgaCount: 0,
      feriasCount: 0,
      eventoCount: 0,
      totalHours: 0,
      workOnHolidays: 0
    };

    currentUserMonthDays.forEach(day => {
      const meta = LEGEND[day.statusCode];
      if (day.statusCode === "T") {
        stats.trabaloCount++;
        stats.totalHours += 8; // Assumes 8-hour work shifts
        if (day.isHoliday) {
          stats.workOnHolidays++;
        }
      } else if (meta?.type === "folga") {
        stats.folgaCount++;
      } else if (meta?.type === "ausente") {
        stats.feriasCount++;
      } else if (meta?.type === "evento") {
        stats.eventoCount++;
      }
    });

    return stats;
  }, [currentUserMonthDays]);

  // Co-workers under the same Manager
  const myTeammates = useMemo(() => {
    if (!currentUser) return [];
    return EMPLOYEES.filter(e => e.gestor === currentUser.gestor && e.nome !== currentUser.nome);
  }, [currentUser]);

  // Daily headcount coverage over the current selected month for the supervisor's team
  const managerMonthTimeline = useMemo(() => {
    if (!currentUser) return [];
    
    // Team of the current supervisor/gestor
    const team = EMPLOYEES.filter(e => e.gestor === currentUser.gestor);
    if (team.length === 0) return [];

    return currentUserMonthDays.map(day => {
      const dateIdx = DATES.indexOf(day.date);
      let onDutyCount = 0;
      let offCount = 0;
      let vacationCount = 0;
      let leaveCount = 0;
      let trainingCount = 0;

      team.forEach(emp => {
        const code = dateIdx !== -1 ? emp.escala[dateIdx] : "F";
        if (code === "T") {
          onDutyCount++;
        } else if (code === "FE") {
          vacationCount++;
        } else if (["F", "FCDF", "FDFE", "FAGR", "X"].includes(code)) {
          offCount++;
        } else if (["RM", "AT", "MS", "AS"].includes(code)) {
          leaveCount++;
        } else if (["CP", "TR"].includes(code)) {
          trainingCount++;
        }
      });

      return {
        date: day.date,
        dayNum: day.dayNum,
        weekDayName: day.weekDayName,
        onDuty: onDutyCount,
        off: offCount,
        vacation: vacationCount,
        leave: leaveCount,
        training: trainingCount,
        total: team.length,
        isHoliday: day.isHoliday,
        holidayLabel: day.holidayLabel,
        rate: Math.round((onDutyCount / team.length) * 100)
      };
    });
  }, [currentUser, currentUserMonthDays]);

  // If the logged in user is actually a Manager (or we want to see management statistics)
  const managedEmployees = useMemo(() => {
    if (!currentUser) return [];
    // If user's name matches a gestor row, search for them
    const possibleTeammates = EMPLOYEES.filter(e => e.gestor === currentUser.nome);
    if (possibleTeammates.length > 0) {
      return possibleTeammates;
    }
    // Fallback: If logged in as someone whose manager is 'OSIRIS', we can toggle dashboard
    return EMPLOYEES.filter(e => e.gestor === currentUser.gestor);
  }, [currentUser]);

  // Filter co-workers for a specific selected date
  const [selectedCalendarDay, setSelectedCalendarDay] = useState<string | null>(null);
  const activeInspectionDay = selectedCalendarDay || (currentUserMonthDays[0]?.date || "01/05/2026");

  // Get everyone working on the same shift on the active inspection day
  const teamDailyAttendance = useMemo(() => {
    const dateIdx = DATES.indexOf(activeInspectionDay);
    if (dateIdx === -1) return [];

    return EMPLOYEES.map(emp => {
      return {
        nome: emp.nome,
        bp: emp.bp,
        gestor: emp.gestor,
        turno: emp.turno,
        status: emp.escala[dateIdx] || "F",
        tipoEscala: emp.tipoEscala
      };
    }).filter(e => {
      const matchSearch = e.nome.toLowerCase().includes(searchTerm.toLowerCase());
      // Filter list based on whether it belongs to current active user's manager team
      const isMyTeam = currentUser ? (e.gestor === currentUser.gestor) : true;
      return matchSearch && isMyTeam;
    });
  }, [activeInspectionDay, searchTerm, currentUser]);

  // Filter overall roster of all 66 employees
  const filteredRoster = useMemo(() => {
    return EMPLOYEES.filter(emp => {
      return (
        emp.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.bp.includes(searchTerm)
      );
    });
  }, [searchTerm]);

  // Variables computed for the manager panel daily analysis tab
  const {
    managerTeam,
    managedOnDuty,
    managedOnVacation,
    managedOnMedical,
    managedOnTraining,
    managedOnRegularOff,
    onDutyPercentage
  } = useMemo(() => {
    if (!currentUser) {
      return {
        managerTeam: [],
        managedOnDuty: [],
        managedOnVacation: [],
        managedOnMedical: [],
        managedOnTraining: [],
        managedOnRegularOff: [],
        onDutyPercentage: 0
      };
    }

    const team = EMPLOYEES.filter(e => e.gestor === currentUser.gestor);
    const dateIdx = DATES.indexOf(activeInspectionDay);

    const onDuty = team.filter(emp => {
      const code = dateIdx !== -1 ? emp.escala[dateIdx] : "F";
      return code === "T";
    });

    const vacation = team.filter(emp => {
      const code = dateIdx !== -1 ? emp.escala[dateIdx] : "F";
      return code === "FE";
    });

    const medical = team.filter(emp => {
      const code = dateIdx !== -1 ? emp.escala[dateIdx] : "F";
      return ["RM", "AT", "MS", "AS"].includes(code);
    });

    const training = team.filter(emp => {
      const code = dateIdx !== -1 ? emp.escala[dateIdx] : "F";
      return ["CP", "TR"].includes(code);
    });

    const regularOff = team.filter(emp => {
      const code = dateIdx !== -1 ? emp.escala[dateIdx] : "F";
      return ["F", "FCDF", "FDFE", "FAGR", "X"].includes(code);
    });

    const percent = Math.round((onDuty.length / Math.max(team.length, 1)) * 100);

    return {
      managerTeam: team,
      managedOnDuty: onDuty,
      managedOnVacation: vacation,
      managedOnMedical: medical,
      managedOnTraining: training,
      managedOnRegularOff: regularOff,
      onDutyPercentage: percent
    };
  }, [currentUser, activeInspectionDay]);

  // Simulated download / export to PDF/Print
  const handlePrint = () => {
    window.print();
  };

  const handleExportPDF = () => {
    if (!currentUser) {
      alert("Nenhum usuário ativo selecionado para exportação.");
      return;
    }

    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    });

    if (activeTab === "gestor") {
      // CASE 1: MANAGER TEAM DASHBOARD REPORT
      // Header Section
      doc.setFillColor(15, 23, 42); // slate-900 (deep charcoal / dark blue)
      doc.rect(0, 0, 210, 38, 'F');
      
      doc.setTextColor(255, 255, 255);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(16);
      doc.text("LATAM AIRLINES • OPERACAO", 15, 14);
      
      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      doc.setTextColor(203, 213, 225); // slate-300
      doc.text("PORTAL DO GESTOR • RELATORIO DO EFETIVO DA EQUIPE", 15, 21);
      
      doc.setTextColor(255, 255, 255);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(13);
      doc.text(`Visao Mensal e Analise de Presenca - ${selectedMonthYear}`, 15, 31);
      
      // Generation date block info on right
      doc.setFont("helvetica", "normal");
      doc.setFontSize(9);
      doc.setTextColor(148, 163, 184); // slate-400
      doc.text(`Gerado em: ${new Date().toLocaleDateString('pt-BR')} ${new Date().toLocaleTimeString('pt-BR')}`, 135, 14);
      doc.text(`Supervisor: ${currentUser.gestor}`, 135, 21);
      doc.text(`Status: Homologado`, 135, 28);

      // Gestor Stats Panel (bordered box)
      doc.setDrawColor(226, 232, 240); // slate-200
      doc.setFillColor(248, 250, 252); // slate-50
      doc.rect(15, 45, 180, 42, 'FD');

      doc.setTextColor(71, 85, 105); // slate-600
      doc.setFont("helvetica", "bold");
      doc.setFontSize(9);
      doc.text("GESTOR RESPONSAVEL:", 20, 52);
      doc.text("TOTAL DE SUBORDINADOS:", 20, 60);
      doc.text("DIA DE INSPECAO ATIVA:", 20, 68);
      doc.text("COBERTURA DA EQUIPE (HOJE):", 20, 76);

      doc.setTextColor(15, 23, 42); // slate-900
      doc.setFont("helvetica", "bold");
      doc.setFontSize(10);
      doc.text(currentUser.gestor, 85, 52);
      doc.setFont("helvetica", "normal");
      doc.text(`${managerTeam.length} colaboradores ativos`, 85, 60);
      doc.text(`${activeInspectionDay}`, 85, 68);
      
      const onDutyText = `${managedOnDuty.length} ativos de ${managerTeam.length} totais (${onDutyPercentage}% de efetivo)`;
      doc.text(onDutyText, 85, 76);

      // Colored box for coverage rate
      if (onDutyPercentage < 40) {
        doc.setFillColor(254, 226, 226); // red-100
        doc.setDrawColor(252, 165, 165); // red-300
        doc.rect(142, 50, 48, 28, 'FD');
        doc.setTextColor(153, 27, 27); // red-800
        doc.setFont("helvetica", "bold");
        doc.setFontSize(12);
        doc.text(`${onDutyPercentage}%`, 166, 62, { align: "center" });
        doc.setFontSize(8);
        doc.text("Efetivo Critico", 166, 70, { align: "center" });
      } else if (onDutyPercentage < 60) {
        doc.setFillColor(254, 243, 199); // amber-100
        doc.setDrawColor(252, 211, 77); // amber-300
        doc.rect(142, 50, 48, 28, 'FD');
        doc.setTextColor(146, 64, 14); // amber-800
        doc.setFont("helvetica", "bold");
        doc.setFontSize(12);
        doc.text(`${onDutyPercentage}%`, 166, 62, { align: "center" });
        doc.setFontSize(8);
        doc.text("Efetivo Alerta", 166, 70, { align: "center" });
      } else {
        doc.setFillColor(209, 250, 229); // emerald-100
        doc.setDrawColor(110, 231, 183); // emerald-300
        doc.rect(142, 50, 48, 28, 'FD');
        doc.setTextColor(6, 95, 70); // emerald-800
        doc.setFont("helvetica", "bold");
        doc.setFontSize(12);
        doc.text(`${onDutyPercentage}%`, 166, 62, { align: "center" });
        doc.setFontSize(8);
        doc.text("Efetivo Adequado", 166, 70, { align: "center" });
      }

      // Attendance Split for the Day
      doc.setFillColor(241, 245, 249); // slate-100
      doc.rect(15, 93, 180, 16, 'F');
      doc.setTextColor(15, 23, 42); // slate-900
      doc.setFontSize(8.5);
      doc.setFont("helvetica", "bold");
      doc.text("DISTRIBUICAO DA EQUIPE HOJE:", 18, 103);
      
      doc.setFont("helvetica", "normal");
      doc.text(`Ativos: ${managedOnDuty.length}`, 75, 103);
      doc.text(`Folga: ${managedOnRegularOff.length}`, 105, 103);
      doc.text(`Afastados/Ferias: ${managedOnVacation.length + managedOnMedical.length}`, 140, 103);

      // Section title
      doc.setTextColor(15, 23, 42);
      doc.setFontSize(11);
      doc.setFont("helvetica", "bold");
      doc.text(`Relacao de Colaboradores e Escala Diaria (${activeInspectionDay})`, 15, 118);

      // List Table Header
      doc.setFillColor(51, 65, 85); // slate-700
      doc.rect(15, 122, 180, 8, 'F');
      
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(8.5);
      doc.setFont("helvetica", "bold");
      doc.text("ID / BP", 18, 127);
      doc.text("Colaborador", 40, 127);
      doc.text("Escala Tipo", 100, 127);
      doc.text("Turno", 130, 127);
      doc.text("Status Hoje", 165, 127);

      let y = 136;
      doc.setFontSize(8);

      managerTeam.forEach((emp, idx) => {
        if (idx % 2 === 0) {
          doc.setFillColor(248, 250, 252);
          doc.rect(15, y - 4, 180, 6, 'F');
        }

        const dateIdx = DATES.indexOf(activeInspectionDay);
        const code = dateIdx !== -1 ? emp.escala[dateIdx] : "F";
        const meta = LEGEND[code] || { title: code, desc: "" };

        doc.setTextColor(100, 116, 139);
        doc.setFont("helvetica", "bold");
        doc.text(`#${emp.bp}`, 18, y);

        doc.setTextColor(15, 23, 42);
        doc.setFont("helvetica", "bold");
        doc.text(emp.nome, 40, y);

        doc.setFont("helvetica", "normal");
        doc.setTextColor(71, 85, 105);
        doc.text(emp.tipoEscala, 100, y);
        doc.text(`Turno ${emp.turno}`, 130, y);

        let badgeColor = [71, 85, 105];
        if (code === "T") {
          badgeColor = [5, 150, 105];
        } else if (code === "FE") {
          badgeColor = [139, 92, 246];
        } else if (["RM", "MS", "AT"].includes(code)) {
          badgeColor = [225, 29, 72];
        } else if (["CP", "TR"].includes(code)) {
          badgeColor = [219, 39, 119];
        }

        doc.setTextColor(badgeColor[0], badgeColor[1], badgeColor[2]);
        doc.setFont("helvetica", "bold");
        doc.text(`${code} - ${meta.title}`, 165, y);

        y += 6.5;

        // Page break if bottom reached
        if (y > 275) {
          doc.addPage();
          doc.setFillColor(51, 65, 85);
          doc.rect(15, 15, 180, 8, 'F');
          
          doc.setTextColor(255, 255, 255);
          doc.setFontSize(8.5);
          doc.text("ID / BP", 18, 20);
          doc.text("Colaborador", 40, 20);
          doc.text("Escala Tipo", 100, 20);
          doc.text("Turno", 130, 20);
          doc.text("Status Hoje", 165, 20);
          
          y = 28;
          doc.setFontSize(8);
        }
      });

      // Disclaimer footer
      if (y < 265) {
        y = 265;
      } else {
        doc.addPage();
        y = 25;
      }

      doc.setDrawColor(226, 232, 240);
      doc.line(15, y, 195, y);
      
      doc.setTextColor(100, 116, 139);
      doc.setFontSize(7.5);
      doc.text("Este documento consolida as escalas da equipe de qualidade operacional supervisionada.", 15, y + 5);
      doc.text("LATAM Airlines Group S.A. - Confidencial e Informativo para fins de planejamento operacional.", 15, y + 8.5);

      doc.save(`LATAM_Relatorio_Equipe_${currentUser.gestor}_${selectedMonthYear.replace('/', '_')}.pdf`);
      return;
    }

    // CASE 2: INDIVIDUAL EMPLOYEE ROSTER REPORT
    // Header Section
    doc.setFillColor(15, 23, 42); // slate-900
    doc.rect(0, 0, 210, 38, 'F');
    
    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    doc.text("LATAM AIRLINES", 15, 15);
    
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(203, 213, 225); // slate-300
    doc.text("SISTEMA INTEGRADO DE ESCALAS • PORTAL CORPORATIVO", 15, 22);
    
    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.text(`Escala Mensal - ${selectedMonthYear}`, 15, 32);
    
    // Right hand date
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(148, 163, 184); // slate-400
    doc.text(`Gerado em: ${new Date().toLocaleDateString('pt-BR')} ${new Date().toLocaleTimeString('pt-BR')}`, 135, 15);
    doc.text(`Chapa / BP: #${currentUser.bp}`, 135, 22);
    
    // Employee Info Card (bordered box)
    doc.setDrawColor(226, 232, 240); // slate-200
    doc.setFillColor(248, 250, 252); // slate-50
    doc.rect(15, 45, 180, 35, 'FD');
    
    doc.setTextColor(71, 85, 105); // slate-600
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.text("COLABORADOR:", 20, 52);
    doc.text("GESTOR:", 20, 59);
    doc.text("TIPO DE ESCALA:", 20, 66);
    doc.text("TURNO DE TRABALHO:", 20, 73);
    
    doc.setTextColor(15, 23, 42); // slate-900
    doc.setFont("helvetica", "bold");
    doc.text(currentUser.nome, 60, 52);
    doc.setFont("helvetica", "normal");
    doc.text(currentUser.gestor, 60, 59);
    doc.text(currentUser.tipoEscala, 60, 66);
    
    const shiftDesc = SHIFTS[currentUser.turno]?.desc || `Turno ${currentUser.turno}`;
    const shiftHours = SHIFTS[currentUser.turno]?.hours || "";
    doc.text(`${shiftDesc} (${shiftHours})`, 60, 73);
    
    // Stats Banner
    doc.setDrawColor(203, 213, 225); // slate-300
    doc.setFillColor(241, 245, 249); // slate-100
    doc.rect(15, 87, 180, 20, 'F');
    
    // Three columns for statistics
    doc.setTextColor(71, 85, 105); // slate-600
    doc.setFontSize(8);
    doc.setFont("helvetica", "bold");
    doc.text("DIAS TRABALHADOS", 20, 93);
    doc.text("HORAS PREVISTAS", 80, 93);
    doc.text("FOLGAS / AUSENCIAS", 140, 93);
    
    doc.setTextColor(15, 23, 42); // slate-900
    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.text(`${monthStats.trabaloCount} dias`, 20, 101);
    doc.text(`${monthStats.totalHours} Horas`, 80, 101);
    doc.text(`${monthStats.folgaCount} Folgas | ${monthStats.feriasCount} Ferias`, 140, 101);
    
    // Scale Table Header
    doc.setFillColor(51, 65, 85); // slate-700
    doc.rect(15, 115, 180, 8, 'F');
    
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(9);
    doc.setFont("helvetica", "bold");
    doc.text("Dia / Data", 20, 120);
    doc.text("Dia da Semana", 60, 120);
    doc.text("Escala / Status", 100, 120);
    doc.text("Descricao de Legenda", 135, 120);
    
    // Table rows
    let y = 127;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    
    currentUserMonthDays.forEach((day, index) => {
      // Background shading for alternating rows
      if (index % 2 === 0) {
        doc.setFillColor(248, 250, 252); // slate-50
        doc.rect(15, y - 4, 180, 6, 'F');
      }
      
      const parts = day.date.split("/");
      const dateText = `${parts[0]}/${parts[1]}`;
      
      // Get weekday name
      const dObj = new Date(parseInt(parts[2]), parseInt(parts[1]) - 1, parseInt(parts[0]));
      const daysOfWeek = ["Domingo", "Segunda-feira", "Terca-feira", "Quarta-feira", "Quinta-feira", "Sexta-feira", "Sábado"];
      const weekDayText = daysOfWeek[dObj.getDay()];
      
      const meta = LEGEND[day.statusCode] || { title: day.statusCode, desc: "Indefinido" };
      
      // Colored indicators on status
      let indicatorColor = [71, 85, 105]; // slate-600
      if (day.statusCode === "T") {
        indicatorColor = [37, 99, 235]; // blue-600
      } else if (day.statusCode === "FE") {
        indicatorColor = [147, 51, 234]; // purple-600
      } else if (["RM", "MS", "AT"].includes(day.statusCode)) {
        indicatorColor = [225, 29, 72]; // rose-600
      } else if (["CP", "TR"].includes(day.statusCode)) {
        indicatorColor = [219, 39, 119]; // pink-600
      } else if (day.statusCode !== "F") {
        indicatorColor = [13, 148, 136]; // teal-600
      }
      
      // Render text
      doc.setTextColor(15, 23, 42);
      doc.setFont("helvetica", "bold");
      doc.text(dateText, 20, y);
      
      doc.setFont("helvetica", "normal");
      doc.text(weekDayText, 60, y);
      
      // Bold status code with custom color
      doc.setTextColor(indicatorColor[0], indicatorColor[1], indicatorColor[2]);
      doc.setFont("helvetica", "bold");
      doc.text(`${day.statusCode}  (${meta.title})`, 100, y);
      
      doc.setTextColor(100, 116, 139);
      doc.setFont("helvetica", "normal");
      
      const descVal = day.isHoliday ? `* Feriado * ${meta.desc}` : meta.desc;
      const truncatedDesc = descVal.length > 36 ? descVal.substring(0, 35) + "..." : descVal;
      doc.text(truncatedDesc, 135, y);
      
      y += 6;
      
      // Page break if we reach the bottom of A4
      if (y > 280) {
        doc.addPage();
        
        // Repeated table header on next page
        doc.setFillColor(51, 65, 85);
        doc.rect(15, 15, 180, 8, 'F');
        
        doc.setTextColor(255, 255, 255);
        doc.setFontSize(9);
        doc.setFont("helvetica", "bold");
        doc.text("Dia / Data", 20, 20);
        doc.text("Dia da Semana", 60, 20);
        doc.text("Escala / Status", 100, 20);
        doc.text("Descricao de Legenda", 135, 20);
        
        y = 27; // Reset y
        doc.setFont("helvetica", "normal");
        doc.setFontSize(8);
      }
    });
    
    // Add signature/disclaimer at the bottom
    if (y < 265) {
      y = 265;
    } else {
      doc.addPage();
      y = 30;
    }
    
    doc.setDrawColor(226, 232, 240);
    doc.line(15, y, 195, y);
    
    doc.setTextColor(100, 116, 139);
    doc.setFontSize(8);
    doc.text("Este documento e uma representacao oficial da escala mensal de trabalho gerada pelo sistema de Gestao de Escalas LATAM.", 15, y + 5);
    doc.text("Quaisquer alteracoes ou divergencias devem ser reportadas imediatamente ao Gestor de Area do respectivo colaborador.", 15, y + 9);
    
    doc.save(`LATAM_Escala_${currentUser.nome.replace(/\s+/g, '_')}_${selectedMonthYear.replace('/', '_')}.pdf`);
  };

  return (
    <div id="shiftpro-root" className="flex h-screen w-screen bg-slate-50 text-slate-900 font-sans overflow-hidden antialiased">
      
      {/* Sidebar (ShiftPro Visualizer Menu) */}
      <aside className="w-72 bg-slate-900 text-white flex flex-col shrink-0 border-r border-slate-800 shadow-xl z-20 transition-all select-none">
        
        {/* Brand Header */}
        <div className="p-6 border-b border-slate-800/80 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center font-bold text-lg text-white shadow-lg shadow-blue-500/20 ring-2 ring-blue-400/30">
              CQ
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-lg tracking-tight leading-none text-white">Escala CQ</span>
              <span className="text-[10px] text-slate-400 tracking-wider font-semibold uppercase mt-1">Escalas de Trabalho</span>
            </div>
          </div>
          <span className="bg-slate-800 px-2 py-0.5 rounded text-[10px] text-blue-400 font-bold font-mono">2026/27</span>
        </div>

        {/* Current User Active Profile */}
        <div className="p-5 border-b border-slate-805 bg-slate-800/30">
          {currentUser ? (
            <div className="flex items-center gap-3.5">
              <div className="relative">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center text-white font-bold text-lg border-2 border-slate-700 shadow-inner">
                  {currentUser.nome.split(" ").map(w => w[0]).slice(0, 2).join("").toUpperCase()}
                </div>
                <span className="absolute -bottom-1 -right-1 flex h-4 w-4">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500 border border-slate-900 justify-center items-center text-[8px] font-bold"></span>
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-bold text-slate-100 truncate" title={currentUser.nome}>
                  {currentUser.nome}
                </h4>
                <p className="text-xs text-slate-400 truncate mt-0.5">BP: #{currentUser.bp}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium bg-slate-800 text-slate-300">
                    Turno: {currentUser.turno}
                  </span>
                  <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold bg-blue-500/10 text-blue-300">
                    {currentUser.tipoEscala}
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="py-2 text-center text-xs text-slate-400">
              Sem usuário ativo selecionado.
            </div>
          )}
        </div>

        {/* Navigation Tabs */}
        <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
          <p className="px-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Menu do Colaborador</p>
          
          <button 
            onClick={() => setActiveTab("escala")}
            className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
              activeTab === "escala" 
                ? "bg-blue-600 text-white shadow-md shadow-blue-600/10" 
                : "text-slate-400 hover:bg-slate-800 hover:text-white"
            }`}
          >
            <span className="flex items-center gap-3">
              <CalendarIcon className={`h-5 w-5 ${activeTab === 'escala' ? 'text-white' : 'text-slate-400'}`} />
              Minha Escala
            </span>
            <span className="text-[10px] bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded font-mono font-bold uppercase">Escala</span>
          </button>

          <button 
            onClick={() => setActiveTab("colegas")}
            className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
              activeTab === "colegas" 
                ? "bg-blue-600 text-white shadow-md shadow-blue-600/10" 
                : "text-slate-400 hover:bg-slate-800 hover:text-white"
            }`}
          >
            <span className="flex items-center gap-3">
              <Users className="h-5 w-5" />
              Equipe do Dia
            </span>
            <span className="text-[10px] bg-slate-850 px-1.5 py-0.5 text-blue-400 rounded-md font-bold font-mono">
              {myTeammates.length + 1}
            </span>
          </button>

          <div className="pt-6">
            <p className="px-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Painel de Liderança</p>
            <button 
              onClick={() => setActiveTab("gestor")}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                activeTab === "gestor" 
                  ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-600/10" 
                  : "text-slate-400 hover:bg-slate-800 hover:text-white"
              }`}
            >
              <span className="flex items-center gap-3">
                <ShieldCheck className="h-5 w-5" />
                Painel do Gestor
              </span>
              <span className="bg-emerald-500/20 text-emerald-400 text-[9px] px-1.5 py-0.5 rounded font-bold uppercase">Gestor</span>
            </button>
          </div>
        </nav>

        {/* Change Profile Selection Dropdown Footer */}
        <div className="p-4 border-t border-slate-850 bg-slate-950/40">
          <div className="flex flex-col gap-2">
            <label className="text-[10px] uppercase tracking-wider text-slate-400 font-extrabold">Trocar Colaborador:</label>
            <div className="relative">
              <select 
                value={currentUser?.nome || ""} 
                onChange={(e) => {
                  const found = EMPLOYEES.find(emp => emp.nome === e.target.value);
                  if (found) {
                    setCurrentUser(found);
                  }
                }}
                className="w-full bg-slate-800 text-white border border-slate-700 px-3.5 py-2.5 rounded-lg text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent select-none transition-all cursor-pointer"
              >
                {EMPLOYEES.map(emp => (
                  <option key={emp.bp} value={emp.nome}>
                    {emp.nome.length > 25 ? `${emp.nome.slice(0, 23)}...` : emp.nome} (BP: #{emp.bp})
                  </option>
                ))}
              </select>
            </div>
            
            <div className="mt-3 bg-slate-800/40 p-3 rounded-xl border border-slate-800 text-center">
              <p className="text-[10px] text-slate-400 uppercase font-semibold">Suporte de Escalas</p>
              <p className="text-xs text-blue-300 font-bold font-mono mt-1">RH Central: (11) 4004-9000</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Workspace */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden bg-slate-50 relative">
        
        {/* Top Floating App Header bar */}
        <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-8 shrink-0 z-10 shadow-sm relative">
          
          <div className="flex items-center gap-4">
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold text-slate-800 tracking-tight">Escala de Trabalho</h1>
                <span className="bg-blue-50 text-blue-700 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase border border-blue-100 flex items-center gap-1">
                  <Sparkles className="h-3 w-3 text-blue-500 fill-current" /> Oficial
                </span>
              </div>
              
              {/* Month navigation controller */}
              <div id="month-nav-box" className="flex items-center gap-2 mt-0.5">
                <button 
                  onClick={() => handleNavMonth("prev")} 
                  disabled={availableMonths.indexOf(selectedMonthYear) === 0}
                  className="p-1 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded transition-all cursor-pointer disabled:opacity-20 disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <p className="text-sm font-bold text-slate-600 min-w-[120px] text-center bg-slate-50 px-3 py-1 rounded-md border border-slate-200 cursor-pointer hover:bg-slate-100">
                  {formatMonthName(selectedMonthYear)}
                </p>
                <button 
                  onClick={() => handleNavMonth("next")}
                  disabled={availableMonths.indexOf(selectedMonthYear) === availableMonths.length - 1}
                  className="p-1 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded transition-all cursor-pointer disabled:opacity-20 disabled:cursor-not-allowed"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Quick Action bar & Profile quick change */}
          <div className="flex items-center gap-4">
            
            {/* View layout switches */}
            {activeTab === "escala" && (
              <div className="bg-slate-100 p-1 rounded-xl border border-slate-200 flex items-center shadow-inner shrink-0 leading-none">
                <button 
                  onClick={() => setLayoutMode("grid")}
                  className={`p-2 rounded-lg transition-all flex items-center gap-1 cursor-pointer ${
                    layoutMode === "grid" 
                      ? "bg-white text-blue-600 shadow-sm font-semibold" 
                      : "text-slate-500 hover:text-slate-705"
                  }`}
                  title="Visualização em Calendário"
                >
                  <Grid className="h-4 w-4" />
                  <span className="text-xs hidden md:inline">Calendário</span>
                </button>
                <button 
                  onClick={() => setLayoutMode("list")}
                  className={`p-2 rounded-lg transition-all flex items-center gap-1 cursor-pointer ${
                    layoutMode === "list" 
                      ? "bg-white text-blue-600 shadow-sm font-semibold" 
                      : "text-slate-500 hover:text-slate-705"
                  }`}
                  title="Visualização em Tabela detalhada"
                >
                  <List className="h-4 w-4" />
                  <span className="text-xs hidden md:inline">Tabela</span>
                </button>
              </div>
            )}

            <button 
              onClick={handlePrint} 
              className="px-4 py-2.5 bg-white text-slate-700 font-semibold border border-slate-200 hover:bg-slate-50 rounded-xl text-xs flex items-center gap-2 transition-all shadow-sm cursor-pointer hover:border-slate-300"
            >
              <Printer className="h-4 w-4" />
              Imprimir Escala
            </button>

            <button 
              onClick={handleExportPDF} 
              className="px-4 py-2.5 bg-blue-600 text-white font-bold hover:bg-blue-700 rounded-xl text-xs flex items-center gap-2 transition-all shadow-md shadow-blue-600/10 cursor-pointer"
            >
              <Download className="h-4 w-4" />
              Baixar em PDF
            </button>
          </div>
        </header>

        {/* Outer view workspace - Scrollable content area */}
        <div className="flex-1 p-8 overflow-y-auto space-y-8">

          {/* Aggregate Month Stats Bar - Only shown for Employee scale views */}
          {currentUser && activeTab === "escala" && (
            <div id="stat-cards-row" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 animate-fade-in shrink-0">
              
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-1.5 h-full bg-blue-500"></div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Dias Trabalhados</p>
                    <p className="text-3xl font-extrabold text-slate-800 mt-1">{monthStats.trabaloCount} dias</p>
                  </div>
                  <div className="p-3 bg-blue-50 text-blue-600 rounded-xl group-hover:bg-blue-100/80 transition-all">
                    <Clock className="h-5 w-5" />
                  </div>
                </div>
                <p className="text-xs text-slate-500 mt-3 flex items-center gap-1.5">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                  Carga Horária total avaliada: <strong className="text-slate-700 font-mono">{monthStats.totalHours}h</strong>
                </p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-1.5 h-full bg-emerald-500"></div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Folgas de Escala</p>
                    <p className="text-3xl font-extrabold text-slate-800 mt-1">{monthStats.folgaCount} dias</p>
                  </div>
                  <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl group-hover:bg-emerald-100/80 transition-all">
                    <CheckCircle className="h-5 w-5" />
                  </div>
                </div>
                <p className="text-xs text-slate-500 mt-3 flex items-center gap-1.5">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  Garante o descanso semanal remunerado
                </p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-1.5 h-full bg-purple-500"></div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Férias programadas</p>
                    <p className="text-3xl font-extrabold text-slate-800 mt-1">{monthStats.feriasCount} dias</p>
                  </div>
                  <div className="p-3 bg-purple-50 text-purple-600 rounded-xl group-hover:bg-purple-100/80 transition-all">
                    <CalendarIcon className="h-5 w-5" />
                  </div>
                </div>
                <p className="text-xs text-slate-500 mt-3 flex items-center gap-1.5">
                  {monthStats.feriasCount > 0 ? (
                    <span className="text-purple-600 font-semibold flex items-center gap-1 text-[11px]">
                      <Sparkles className="h-3.5 w-3.5 fill-current" /> Período de descanso ativo neste mês!
                    </span>
                  ) : (
                    <span className="text-slate-400">Sem férias programadas para este mês</span>
                  )}
                </p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-1.5 h-full bg-amber-500"></div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Feriados no Mês</p>
                    <p className="text-3xl font-extrabold text-slate-800 mt-1">
                      {currentUserMonthDays.filter(d => d.isHoliday).length} dias
                    </p>
                  </div>
                  <div className="p-3 bg-amber-50 text-amber-600 rounded-xl group-hover:bg-amber-100/80 transition-all">
                    <Award className="h-5 w-5" />
                  </div>
                </div>
                <p className="text-xs text-slate-500 mt-3 flex items-center gap-1.5">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-amber-550" />
                  Feriados escalados para trabalhar: <strong className="text-slate-700 font-mono">{monthStats.workOnHolidays}</strong>
                </p>
              </div>

            </div>
          )}

          {/* MAIN TABS VIEWS SWITCH */}
          {activeTab === "escala" && currentUser && (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col overflow-hidden">
              
              {/* Card sub header with filters and dynamic info */}
              <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-50/50">
                <div>
                  <h2 className="font-bold text-slate-800 text-base">Tabela de Trabalho Recomendada</h2>
                  <p className="text-xs text-slate-500 mt-0.5">Clique em qualquer dia do calendário para ver detalhes do turno</p>
                </div>
                
                {/* Visual state legend toggle filter */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider mr-2">Legendas:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {Object.entries(LEGEND).slice(0, 6).map(([code, meta]) => (
                      <span 
                        key={code}
                        onMouseEnter={() => setHoveredLegend(code)}
                        onMouseLeave={() => setHoveredLegend(null)}
                        className={`px-2 py-1 text-[10px] font-bold rounded-lg cursor-help transition-all ${meta.badge} ${
                          hoveredLegend === code ? 'scale-105 shadow-sm' : ''
                        }`}
                        title={meta.desc}
                      >
                        {code}: {meta.title}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Layout mode components */}
              {layoutMode === "grid" ? (
                /* Traditional Monthly Calendar Grid layout formatted beautifully */
                <div className="p-6">
                  <div className="grid grid-cols-7 gap-3 mb-3 text-center">
                    {["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"].map(day => (
                      <div key={day} className="text-xs font-bold text-slate-400 uppercase tracking-wider py-2">
                        {day}
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-7 gap-3">
                    {/* Render empty offset columns for calendar aligned with day of week */}
                    {Array.from({ length: (DATES.indexOf(currentUserMonthDays[0]?.date) + 5) % 7 }).map((_, idx) => (
                      <div key={`offset-${idx}`} className="bg-slate-50/50 border border-slate-100 rounded-xl min-h-[90px] opacity-40"></div>
                    ))}

                    {/* Active days in the month */}
                    {currentUserMonthDays.map(day => {
                      const legendMeta = LEGEND[day.statusCode] || { title: "Unknow", color: "bg-slate-100 text-slate-800", badge: "bg-slate-100" };
                      const dateObj = new Date(day.date.split("/").reverse().join("-"));
                      const formattedColleagueDate = day.date;
                      
                      return (
                        <div 
                          key={day.date}
                          onClick={() => {
                            setSelectedCalendarDay(day.date);
                            setActiveTab("colegas");
                          }}
                          className={`min-h-[110px] p-3 rounded-xl border transition-all cursor-pointer flex flex-col justify-between group relative ${
                            day.isHoliday 
                              ? "border-amber-300 bg-amber-50/10 hover:border-amber-400 hover:shadow-md" 
                              : "border-slate-200 bg-white hover:border-blue-400 hover:shadow-md"
                          }`}
                        >
                          {/* Top row of card */}
                          <div className="flex items-center justify-between">
                            <span className={`text-sm font-extrabold ${day.isHoliday ? 'text-amber-800 bg-amber-100/60 px-1.5 py-0.5 rounded' : 'text-slate-800 group-hover:text-blue-600'}`}>
                              {day.day}
                            </span>
                            
                            {day.isHoliday && (
                              <span className="h-2 w-2 rounded-full bg-amber-500" title={HOLIDAY_LABELS[day.date]} />
                            )}
                          </div>

                          {/* Middle row: Shift status block */}
                          <div className="my-2.5">
                            <span className={`inline-flex px-2 py-1 rounded-md text-[10px] font-bold tracking-wide uppercase leading-tight ${legendMeta.color}`}>
                              {day.statusCode}
                            </span>
                          </div>

                          {/* Bottom row: hours representation */}
                          <div className="text-[10px] text-slate-400 font-mono flex items-center justify-between">
                            <span>{day.statusCode === "T" ? SHIFTS[currentUser.turno]?.hours || "08:00 - 17:00" : "-"}</span>
                          </div>

                          {/* Mini tooltip for holiday on hover */}
                          {day.isHoliday && (
                            <div className="hidden group-hover:block absolute bottom-full left-0 mb-1 w-48 bg-slate-900 text-white text-[10px] p-2 rounded shadow-lg z-30 font-semibold pointer-events-none">
                              {HOLIDAY_LABELS[day.date]}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                /* Alternate table spreadsheet view */
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead className="sticky top-0 bg-white shadow-sm z-10 border-b border-slate-200">
                      <tr>
                        <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Data / Dia</th>
                        <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Período</th>
                        <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Horário de Trabalho</th>
                        <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">Status da Escala</th>
                        <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Gestor Responsável</th>
                        <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Status de Confirmação</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {currentUserMonthDays.map(day => {
                        const legendMeta = LEGEND[day.statusCode] || { title: "Unknow", desc: "-", color: "bg-slate-100", badge: "bg-slate-100", type: "folga" };
                        const isOff = legendMeta.type === "folga" || legendMeta.type === "ausente";
                        
                        return (
                          <tr 
                            key={day.date}
                            className={`hover:bg-slate-50/50 transition-colors ${
                              day.isHoliday ? "bg-amber-50/20" : day.statusCode === "T" ? "bg-blue-50/10" : ""
                            }`}
                          >
                            <td className="px-6 py-4">
                              <p className="text-sm font-extrabold text-slate-900">{day.date}</p>
                              <p className="text-[10px] text-slate-400 font-semibold uppercase">{day.isHoliday ? "Feriado" : "Dia Útil"}</p>
                            </td>
                            <td className="px-6 py-4">
                              {isOff ? (
                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${legendMeta.color}`}>
                                  {legendMeta.title}
                                </span>
                              ) : (
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-800">
                                  {SHIFTS[currentUser.turno]?.desc || "Padrão"}
                                </span>
                              )}
                            </td>
                            <td className="px-6 py-4 text-sm text-slate-700 font-mono">
                              {day.statusCode === "T" ? SHIFTS[currentUser.turno]?.hours || "08:00 - 17:00" : "-"}
                            </td>
                            <td className="px-6 py-4">
                              <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold tracking-wider font-mono ${legendMeta.color}`}>
                                {day.statusCode}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-sm text-slate-500 font-semibold uppercase">
                              {currentUser.gestor}
                            </td>
                            <td className="px-6 py-4">
                              {day.statusCode === "T" ? (
                                <span className="text-emerald-600 flex items-center gap-1.5 text-xs font-bold">
                                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                  Confirmado
                                </span>
                              ) : (
                                <span className="text-slate-400 text-xs font-semibold">Liberado</span>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Informative footer */}
              <div className="p-6 border-t border-slate-100 text-xs text-slate-400 bg-slate-50/30 flex items-center gap-2">
                <Info className="h-4 w-4 text-slate-400 shrink-0" />
                <span>Consulte sempre a sua liderança imediata ({currentUser.gestor}) em caso de dúvidas sobre alterações nas escalas ou férias programadas.</span>
              </div>

            </div>
          )}

          {/* TEAM MEMBERS / SHIFTS SHARING TAB */}
          {activeTab === "colegas" && currentUser && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Left Column: Date Selector & Statistics */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col space-y-6">
                <div>
                  <h3 className="font-bold text-slate-800 text-lg leading-snug">Visualizar Dia Selecionado</h3>
                  <p className="text-xs text-slate-550 mt-1">Selecione uma data para analisar toda a cobertura da equipe neste dia.</p>
                </div>

                {/* Day Quick selector dropdown */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase">Selecione uma data:</label>
                  <select
                    value={activeInspectionDay}
                    onChange={(e) => setSelectedCalendarDay(e.target.value)}
                    className="w-full bg-slate-50 text-slate-800 border-2 border-slate-200 px-3.5 py-3 rounded-xl text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent cursor-pointer transition-colors"
                  >
                    {currentUserMonthDays.map(d => (
                      <option key={d.date} value={d.date}>
                        {d.date} - {d.isHoliday ? "Feriado" : "Dia normal"} ({LEGEND[d.statusCode]?.title})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="bg-slate-50 border border-slate-100 p-4 rounded-xl flex items-start gap-3">
                  <Info className="h-5 w-5 text-blue-500 shrink-0 mt-0.5" />
                  <div className="text-xs text-slate-650 leading-relaxed">
                    <p className="font-bold text-slate-800 mb-0.5">Gestor Responsável: {currentUser.gestor}</p>
                    Para propor uma troca oficial de turnos com um colega habilitado, ambos precisam estar com status correspondente na mesma semana.
                  </div>
                </div>

                {/* Legend list summary */}
                <div className="border-t border-slate-100 pt-6 space-y-3.5">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Resumo de Status do Dia</h4>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="p-2.5 bg-blue-50 text-blue-800 rounded-lg flex items-center justify-between font-bold">
                      <span>Trabalho (T)</span>
                      <span className="bg-blue-200/50 px-2 py-0.5 rounded font-mono">
                        {teamDailyAttendance.filter(e => e.status === "T").length}
                      </span>
                    </div>
                    <div className="p-2.5 bg-slate-100 text-slate-800 rounded-lg flex items-center justify-between font-bold border border-slate-200">
                      <span>Folga (F)</span>
                      <span className="bg-slate-200 px-2 py-0.5 rounded font-mono">
                        {teamDailyAttendance.filter(e => ["F","FCDF","FDFE","FAGR"].includes(e.status)).length}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Columns: Teammates availability roster table */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 lg:col-span-2 flex flex-col overflow-hidden">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-6 border-b border-slate-100 gap-4">
                  <div>
                    <h3 className="font-bold text-slate-800 text-base">Quem trabalha comigo em {activeInspectionDay}?</h3>
                    <p className="text-xs text-slate-500 mt-1">Lista filtrada da equipe do Gestor: <strong className="text-slate-700 font-bold">{currentUser.gestor}</strong></p>
                  </div>

                  {/* Filter search box */}
                  <div className="relative w-full sm:w-64">
                    <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
                    <input 
                      type="text"
                      placeholder="Pesquisar colega..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 pl-10 pr-4 py-2 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto mt-4 max-h-[460px]">
                  <div className="space-y-3 pr-2">
                    {teamDailyAttendance.map(colleague => {
                      const statusMeta = LEGEND[colleague.status] || { title: "Desconhecido", desc: "-", color: "bg-slate-105 text-slate-800", badge: "bg-slate-100" };
                      const isMe = colleague.nome === currentUser.nome;
                      
                      return (
                        <div 
                          key={colleague.bp}
                          className={`p-4 rounded-xl border flex items-center justify-between transition-all ${
                            isMe 
                              ? "bg-blue-50/50 border-blue-200 shadow-sm" 
                              : "bg-white border-slate-200 hover:border-slate-300"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold text-sm ${
                              isMe ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-750"
                            }`}>
                              {colleague.nome.split(" ").map(w => w[0]).slice(0, 2).join("").toUpperCase()}
                            </div>
                            <div className="flex flex-col">
                              <span className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
                                {colleague.nome} 
                                {isMe && (
                                  <span className="bg-blue-100 text-blue-800 text-[9px] font-bold px-1.5 py-0.2 rounded font-mono uppercase">Você</span>
                                )}
                              </span>
                              <span className="text-[10px] text-slate-400 font-semibold uppercase">ID BP: #{colleague.bp} • Turno: {colleague.turno}</span>
                            </div>
                          </div>

                          <div className="flex items-center gap-3">
                            {/* Shift Hours description */}
                            <span className="text-xs text-slate-500 font-mono hidden md:inline">
                              {colleague.status === "T" ? SHIFTS[colleague.turno]?.hours || "08:00 - 17:00" : "De Folga"}
                            </span>
                            <span className={`px-2.5 py-1 text-xs font-bold rounded-lg tracking-wider uppercase ${statusMeta.color}`}>
                              {statusMeta.title} ({colleague.status})
                            </span>
                          </div>
                        </div>
                      );
                    })}

                    {teamDailyAttendance.length === 0 && (
                      <div className="py-12 text-center text-slate-400 text-sm">
                        Nenhum colega de equipe encontrado com essa pesquisa.
                      </div>
                    )}
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* MANAGER PANEL TAB */}
          {activeTab === "gestor" && currentUser && (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 flex flex-col space-y-6">
              
              {/* Header inside Gestor */}
              <div className="pb-6 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h3 className="font-extrabold text-slate-800 text-lg">Painel de Administração do Gestor</h3>
                  <p className="text-xs text-slate-550 mt-0.5">Dados agregados do grupo de supervisão. Gestores cadastrados: <strong className="text-slate-800 font-bold">OSIRIS, MATEUS, FERNANDO</strong>.</p>
                </div>
                
                {/* Manager Quick Switch Filter */}
                <div className="flex items-center gap-2 text-xs">
                  <Filter className="h-4 w-4 text-slate-400" />
                  <span className="font-bold text-slate-500">Filtrar Equipe:</span>
                  <div className="bg-slate-100 p-0.5 rounded-lg border border-slate-200 flex">
                    {["OSIRIS", "MATEUS", "FERNANDO"].map((gestorOption) => (
                      <button
                        key={gestorOption}
                        onClick={() => {
                          // Change currentUser to first employee of that gestor to simulate that manager path
                          const found = EMPLOYEES.find(e => e.gestor === gestorOption);
                          if (found) {
                            setCurrentUser(found);
                          }
                        }}
                        className={`px-3 py-1.5 rounded-md font-bold transition-all cursor-pointer ${
                          currentUser.gestor === gestorOption 
                            ? "bg-white text-emerald-700 shadow-sm" 
                            : "text-slate-500 hover:text-slate-800"
                        }`}
                      >
                        {gestorOption}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Roster overview Statistics */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                
                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 shadow-inner flex items-center justify-between">
                  <div className="space-y-0.5">
                    <p className="text-xs font-bold text-slate-400 uppercase">Equipe de Supervisão</p>
                    <p className="text-2xl font-black text-slate-800">
                      {managerTeam.length} colaboradores
                    </p>
                  </div>
                  <Users className="h-8 w-8 text-slate-400" />
                </div>

                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 shadow-inner flex items-center justify-between">
                  <div className="space-y-0.5">
                    <p className="text-xs font-bold text-slate-400 uppercase">Presença Diária ({activeInspectionDay.substring(0, 5)})</p>
                    <p className={`text-2xl font-black ${onDutyPercentage < 40 ? "text-amber-500 animate-pulse" : "text-emerald-800"}`}>
                      {managedOnDuty.length} ativos ({onDutyPercentage}%)
                    </p>
                  </div>
                  <Clock className="h-8 w-8 text-emerald-600" />
                </div>

                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 shadow-inner flex items-center justify-between">
                  <div className="space-y-0.5">
                    <p className="text-xs font-bold text-slate-400 uppercase">Indisponibilidade / Folgas</p>
                    <p className="text-2xl font-black text-blue-700">
                      {managedOnRegularOff.length + managedOnMedical.length + managedOnVacation.length} ausentes
                    </p>
                  </div>
                  <CheckCircle className="h-8 w-8 text-blue-500" />
                </div>

              </div>

              {/* Sub-tabs Selector inside Gestor */}
              <div className="flex border-b border-slate-100 mb-2">
                <button
                  onClick={() => setManagerSubTab("analise")}
                  className={`px-5 py-3 text-xs font-extrabold uppercase tracking-wider flex items-center gap-2 border-b-2 transition-all cursor-pointer ${
                    managerSubTab === "analise"
                      ? "border-blue-600 text-blue-600 bg-blue-50/20"
                      : "border-transparent text-slate-400 hover:text-slate-600"
                  }`}
                >
                  <Users className="h-4 w-4" />
                  Análise Efetivo - Diária
                </button>
                <button
                  onClick={() => setManagerSubTab("cadastro")}
                  className={`px-5 py-3 text-xs font-extrabold uppercase tracking-wider flex items-center gap-2 border-b-2 transition-all cursor-pointer ${
                    managerSubTab === "cadastro"
                      ? "border-blue-600 text-blue-600 bg-blue-50/20"
                      : "border-transparent text-slate-400 hover:text-slate-600"
                  }`}
                >
                  <List className="h-4 w-4" />
                  Relação de Colaboradores
                </button>
              </div>

              {/* TAB 1: DAILY EFFECTIVE ANALYSIS */}
              {managerSubTab === "analise" && (
                <div className="space-y-6">
                  
                  {/* Timeline Curve */}
                  <div className="bg-slate-900 text-white rounded-2xl p-6 border border-slate-800 space-y-4">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                      <div>
                        <h4 className="font-extrabold text-[#f3f4f6] text-sm flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-full bg-blue-500 inline-block"></span>
                          Curva de Efetivo - Diária ({selectedMonthYear})
                        </h4>
                        <p className="text-[11px] text-slate-400 mt-0.5">Clique em uma barra para detalhar as coberturas do respectivo dia.</p>
                      </div>
                      <div className="flex items-center gap-4 text-[10px] text-slate-400 uppercase font-semibold">
                        <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded bg-emerald-500" /> Adequado (&gt;= 60%)</span>
                        <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded bg-amber-500" /> Alerta (40% - 59%)</span>
                        <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded bg-red-500" /> Crítico (&lt; 40%)</span>
                      </div>
                    </div>

                    {/* Timeline chart area */}
                    <div className="pt-4 pb-2">
                      <div className="flex items-end justify-between h-28 gap-1 outline-none">
                        {managerMonthTimeline.map((dayData) => {
                          const isCurrent = activeInspectionDay === dayData.date;
                          const rate = dayData.rate;
                          
                          // Color according to threshold
                          let barColor = "bg-emerald-500 hover:bg-emerald-400";
                          let ringColor = "ring-emerald-500/20";
                          if (rate < 40) {
                            barColor = "bg-red-500 hover:bg-red-400 animate-pulse";
                            ringColor = "ring-red-500/20";
                          } else if (rate < 60) {
                            barColor = "bg-amber-500 hover:bg-amber-400";
                            ringColor = "ring-amber-500/20";
                          }

                          return (
                            <div 
                              key={dayData.date}
                              onClick={() => setSelectedCalendarDay(dayData.date)}
                              className="group flex-1 flex flex-col items-center cursor-pointer transition-all"
                            >
                              {/* Tooltip on Hover */}
                              <div className="relative w-full">
                                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:flex flex-col items-center z-30">
                                  <div className="bg-slate-950 text-white text-[10px] whitespace-nowrap p-2 rounded-lg border border-slate-800 shadow-xl flex flex-col items-center font-bold">
                                    <span className="text-blue-400">{dayData.date}</span>
                                    <span>{dayData.onDuty} de {dayData.total} ativos</span>
                                    <span className="text-slate-400 text-[9px]">{dayData.rate}% da Equipe</span>
                                  </div>
                                  <div className="w-2 h-2 bg-slate-950 rotate-45 -mt-1 border-r border-b border-slate-800" />
                                </div>
                              </div>

                              {/* Bar container */}
                              <div className="w-full bg-slate-800 h-24 rounded-lg flex items-end overflow-hidden relative border border-slate-850 shadow-inner">
                                <div 
                                  className={`w-full rounded-t-sm transition-all duration-300 ${barColor} ${isCurrent ? "brightness-125 ring-4 " + ringColor : ""}`}
                                  style={{ height: `${Math.max(rate, 8)}%` }}
                                />
                                {dayData.isHoliday && (
                                  <span className="absolute top-1 text-[8px] font-bold text-red-400 left-1/2 -translate-x-1/2 select-none" title={dayData.holidayLabel}>★</span>
                                )}
                              </div>

                              {/* Day Label */}
                              <span className={`text-[10px] font-bold font-mono mt-1.5 select-none transition-colors ${isCurrent ? "text-blue-400 ring-1 ring-blue-500/30 px-1 rounded bg-blue-950" : "text-slate-500 hover:text-slate-300"}`}>
                                {dayData.dayNum}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Inspector split view */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
                    
                    {/* Left: Inspector summary info */}
                    <div className="lg:col-span-4 bg-slate-50 p-6 rounded-2xl border border-slate-200 shadow-inner flex flex-col justify-between space-y-4">
                      <div className="space-y-3">
                        <div className="flex items-center gap-2">
                          <CalendarIcon className="h-5 w-5 text-blue-600 shrink-0" />
                          <h5 className="font-extrabold text-slate-800 text-sm">Inspeção Detalhada</h5>
                        </div>
                        <div className="p-3 bg-white rounded-xl border border-slate-200">
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Dia Selecionado</p>
                          <p className="text-lg font-black text-slate-800 mt-1">
                            {activeInspectionDay}
                          </p>
                          <p className="text-xs text-blue-600 font-bold mt-1 uppercase tracking-wider">
                            {managerMonthTimeline.find(d => d.date === activeInspectionDay)?.weekDayName || ""}
                            {managerMonthTimeline.find(d => d.date === activeInspectionDay)?.isHoliday ? " • Feriado" : ""}
                          </p>
                          {managerMonthTimeline.find(d => d.date === activeInspectionDay)?.isHoliday && (
                            <p className="text-[10px] text-amber-700 font-semibold bg-amber-50 mt-1.5 border border-amber-100 p-2 rounded-lg">
                              {managerMonthTimeline.find(d => d.date === activeInspectionDay)?.holidayLabel}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Cobertura Status Card */}
                      <div className="p-4 bg-white rounded-xl border border-slate-200 space-y-3">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Nível de Cobertura da Equipe</p>
                        <div className="flex items-baseline gap-2">
                          <span className="text-3xl font-black text-slate-800">{onDutyPercentage}%</span>
                          <span className="text-xs text-slate-500 font-semibold">({managedOnDuty.length} de {managerTeam.length} ativos)</span>
                        </div>
                        
                        {/* Rich visual gauge bar */}
                        <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full transition-all duration-500 ${
                              onDutyPercentage < 40 ? "bg-red-500" : onDutyPercentage < 60 ? "bg-amber-500" : "bg-emerald-500"
                            }`}
                            style={{ width: `${onDutyPercentage}%` }}
                          />
                        </div>

                        {/* Descriptive Alert status */}
                        <div className={`text-[10.5px] font-bold p-2.5 rounded-lg flex items-center gap-1.5 ${
                          onDutyPercentage < 40 
                            ? "bg-red-50 text-red-800 border border-red-100" 
                            : onDutyPercentage < 60 
                              ? "bg-amber-50 text-amber-800 border border-amber-100" 
                              : "bg-emerald-50 text-emerald-800 border border-emerald-100"
                        }`}>
                          <AlertCircle className="h-4 w-4 shrink-0" />
                          {onDutyPercentage < 40 
                            ? "Efetivo CRÍTICO! Risco operacional." 
                            : onDutyPercentage < 60 
                              ? "Efetivo em ALERTA! Cobertura moderada." 
                              : "Efetivo ADEQUADO. Cobertura conforme."
                          }
                        </div>
                      </div>
                    </div>

                    {/* Right: Roster Coverage by Shift */}
                    <div className="lg:col-span-8 space-y-4">
                      <h5 className="font-extrabold text-slate-800 text-sm flex items-center justify-between">
                        <span>Distribuição do Efetivo Escalado (Hoje)</span>
                        <span className="text-xs font-bold px-2.5 py-1 bg-blue-50 text-blue-700 border border-blue-100 rounded-lg">
                          {managedOnDuty.length} Colaboradores Ativos
                        </span>
                      </h5>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {["1", "2", "3"].map((turnoNum) => {
                          const shiftDef = SHIFTS[turnoNum];
                          const peopleInShift = managedOnDuty.filter(e => e.turno === turnoNum);
                          return (
                            <div key={turnoNum} className="border border-slate-200 rounded-2xl p-4 bg-white shadow-sm flex flex-col justify-between min-h-[160px]">
                              <div>
                                <div className="flex items-center justify-between pb-2 border-b border-slate-100 mb-3">
                                  <span className={`text-[9px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded border ${shiftDef.color}`}>
                                    T{turnoNum}
                                  </span>
                                  <span className="text-[11px] font-mono font-bold text-slate-400">
                                    {shiftDef.hours}
                                  </span>
                                </div>
                                <p className="text-xs font-black text-slate-800">{shiftDef.desc}</p>
                                <p className="text-[9px] text-slate-400 mt-2.5 uppercase font-bold tracking-wider">Escalados ({peopleInShift.length}):</p>
                                
                                {/* List of personnel */}
                                <div className="mt-2 text-xs space-y-1">
                                  {peopleInShift.map((p) => (
                                    <div key={p.bp} className="flex items-center gap-1.5 text-slate-700 font-semibold truncate">
                                      <div className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                                      <span className="truncate" title={p.nome}>{p.nome.split(" ").slice(0, 2).join(" ")}</span>
                                    </div>
                                  ))}
                                  {peopleInShift.length === 0 && (
                                    <p className="text-[11px] text-slate-400 italic font-medium mt-1">Nenhum colaborador</p>
                                  )}
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      {/* Special lists */}
                      <div className="p-4 bg-amber-50/40 rounded-2xl border border-amber-200/40">
                        <h6 className="text-xs font-bold text-amber-900 flex items-center gap-1.5 mb-3">
                          <Info className="h-4 w-4 text-amber-600 shrink-0" />
                          Afastamentos, Programações Especiais e Folgas ({activeInspectionDay})
                        </h6>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          {/* Vacations */}
                          <div>
                            <p className="text-[9px] font-extrabold text-purple-800 uppercase tracking-widest mb-1.5">FÉRIAS ({managedOnVacation.length}):</p>
                            <div className="space-y-1">
                              {managedOnVacation.map(p => (
                                <div key={p.bp} className="text-xs text-slate-600 flex items-center gap-1.5 leading-tight font-semibold">
                                  <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                                  <span className="truncate">{p.nome.split(" ").slice(0, 2).join(" ")}</span>
                                </div>
                              ))}
                              {managedOnVacation.length === 0 && <p className="text-[10px] text-slate-400 italic">Nenhum</p>}
                            </div>
                          </div>

                          {/* Medical / Health leaves */}
                          <div>
                            <p className="text-[9px] font-extrabold text-rose-800 uppercase tracking-widest mb-1.5">SAÚDE ({managedOnMedical.length}):</p>
                            <div className="space-y-1">
                              {managedOnMedical.map(p => {
                                const idx = DATES.indexOf(activeInspectionDay);
                                const code = idx !== -1 ? p.escala[idx] : "AT";
                                return (
                                  <div key={p.bp} className="text-xs text-slate-600 flex items-center gap-1.5 leading-tight font-semibold">
                                    <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                                    <span className="truncate">{p.nome.split(" ").slice(0, 2).join(" ")} <strong className="text-rose-600 font-bold">({code})</strong></span>
                                  </div>
                                );
                              })}
                              {managedOnMedical.length === 0 && <p className="text-[10px] text-slate-400 italic">Nenhum</p>}
                            </div>
                          </div>

                          {/* Training leaves */}
                          <div>
                            <p className="text-[9px] font-extrabold text-indigo-850 uppercase tracking-widest mb-1.5">TREINAMENTO ({managedOnTraining.length}):</p>
                            <div className="space-y-1">
                              {managedOnTraining.map(p => {
                                const idx = DATES.indexOf(activeInspectionDay);
                                const code = idx !== -1 ? p.escala[idx] : "CP";
                                return (
                                  <div key={p.bp} className="text-xs text-slate-600 flex items-center gap-1.5 leading-tight font-semibold">
                                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                                    <span className="truncate">{p.nome.split(" ").slice(0, 2).join(" ")} <strong className="text-indigo-600 font-bold">({code})</strong></span>
                                  </div>
                                );
                              })}
                              {managedOnTraining.length === 0 && <p className="text-[10px] text-slate-400 italic">Nenhum</p>}
                            </div>
                          </div>
                        </div>
                      </div>

                    </div>
                  </div>

                </div>
              )}

              {/* TAB 2: STAFF LIST / DATABASE */}
              {managerSubTab === "cadastro" && (
                <div className="flex flex-col space-y-4">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                      <h3 className="font-bold text-slate-800 text-base">Relação Completa de Escalas da Equipe ({currentUser.gestor})</h3>
                      <p className="text-xs text-slate-500 mt-1">Clique para alternar o colaborador no painel lateral esquerdo.</p>
                    </div>

                    <div className="relative w-full sm:w-72">
                      <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                      <input 
                        type="text"
                        placeholder="Filtrar por nome ou BP..."
                        value={managerSearch}
                        onChange={(e) => setManagerSearch(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 pl-9 pr-4 py-2 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>

                  {/* Scrollable list of employees under management */}
                  <div className="overflow-x-auto border border-slate-200 rounded-xl">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-200">
                          <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase">Colaborador</th>
                          <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase">ID BP</th>
                          <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase">Tipo de Escala</th>
                          <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase">Turno de Trabalho</th>
                          <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase">Férias Agendadas</th>
                          <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase text-right">Ação</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {EMPLOYEES.filter(e => {
                          const matchManager = e.gestor === currentUser.gestor;
                          const matchText = e.nome.toLowerCase().includes(managerSearch.toLowerCase()) || e.bp.includes(managerSearch);
                          return matchManager && matchText;
                        }).map((emp) => {
                          const vacationDays = emp.escala.filter(code => code === "FE").length;

                          return (
                            <tr key={emp.bp} className="hover:bg-slate-50/40 transition-colors">
                              <td className="px-6 py-4">
                                <span className="text-sm font-bold text-slate-800">{emp.nome}</span>
                              </td>
                              <td className="px-6 py-4 text-sm text-slate-500 font-mono">
                                #{emp.bp}
                              </td>
                              <td className="px-6 py-4">
                                <span className="inline-flex px-2 py-0.5 rounded text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-100 uppercase">
                                  {emp.tipoEscala}
                                </span>
                              </td>
                              <td className="px-6 py-4">
                                <span className="text-xs text-slate-600 font-semibold">
                                  Turno {emp.turno} ({emp.turno === "1" ? "Manhã" : emp.turno === "2" ? "Tarde" : "Noite"})
                                </span>
                              </td>
                              <td className="px-6 py-4">
                                {vacationDays > 0 ? (
                                  <span className="inline-flex px-2 py-0.5 text-[10px] font-semibold bg-purple-50 text-purple-700 border border-purple-100 rounded">
                                    {vacationDays} dias programados
                                  </span>
                                ) : (
                                  <span className="text-xs text-slate-400">-</span>
                                )}
                              </td>
                              <td className="px-6 py-4 text-right">
                                <button
                                  onClick={() => {
                                    setCurrentUser(emp);
                                    setActiveTab("escala");
                                  }}
                                  className="px-3.5 py-1.5 bg-blue-600 text-white font-bold hover:bg-blue-700 rounded-lg text-xs transition-colors hover:shadow-sm"
                                >
                                  Selecionar
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

            </div>
          )}

        </div>

        {/* Desktop App Footer */}
        <footer className="h-12 border-t border-slate-200 bg-white flex items-center justify-between px-8 shrink-0 text-xs text-slate-400 font-semibold select-none z-10 shadow-inner">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 relative" />
            <span>Escala atualizada em: <strong>01 Mai 2026 às 09:15</strong></span>
          </div>
          <div className="hidden sm:block">
            Portal de Escalas para Colaboradores v2.4.0-stable | Todos os direitos reservados
          </div>
        </footer>

      </main>
    </div>
  );
}
