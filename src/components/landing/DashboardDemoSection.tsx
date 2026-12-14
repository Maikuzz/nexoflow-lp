"use client";

import { useMemo, useState } from "react";
import {
  INITIAL_DEMO_TASKS,
  type DemoTask,
  type TaskPriority,
  type TaskStatus,
} from "@/data/landing-data";

const SIDEBAR_ITEMS = [
  "Visão geral",
  "Quadro de tarefas",
  "Minha agenda",
  "Equipe",
] as const;

const AREAS = ["Todos", "MÍDIA", "OPERAÇÕES", "COMERCIAL", "MARKETING"] as const;
const PRIORITIES = ["Todas", "Alta", "Média", "Baixa"] as const;

const NEXT_STATUS: Record<TaskStatus, TaskStatus> = {
  todo: "in_progress",
  in_progress: "done",
  done: "todo",
};

function priorityBadgeClass(priority: TaskPriority, status: TaskStatus) {
  if (status === "done") {
    return "bg-[#d9fa79] text-[#102821]";
  }
  if (priority === "Alta") {
    return "bg-[#f6ebdd] text-[#6c4824]";
  }
  return "bg-[#f4f7f1] text-[#102821]";
}

export function DashboardDemoSection() {
  const [tasks, setTasks] = useState<DemoTask[]>(INITIAL_DEMO_TASKS);
  const [activeNav, setActiveNav] = useState<string>("Quadro de tarefas");
  const [selectedArea, setSelectedArea] = useState<string>("Todos");
  const [selectedPriority, setSelectedPriority] = useState<string>("Todas");
  const [isAdding, setIsAdding] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newArea, setNewArea] = useState<DemoTask["area"]>("OPERAÇÕES");
  const [newPriority, setNewPriority] = useState<TaskPriority>("Média");

  const filteredTasks = useMemo(() => {
    return tasks.filter((t) => {
      const areaOk = selectedArea === "Todos" || t.area === selectedArea;
      const prioOk =
        selectedPriority === "Todas" || t.priority === selectedPriority;
      return areaOk && prioOk;
    });
  }, [tasks, selectedArea, selectedPriority]);

  const columns: {
    key: TaskStatus;
    title: string;
    bg: string;
  }[] = [
    { key: "todo", title: "A fazer", bg: "bg-[#f4f7f1]" },
    { key: "in_progress", title: "Em andamento", bg: "bg-[#e3f2e9]" },
    { key: "done", title: "Concluídas", bg: "bg-[#f4f7f1]" },
  ];

  const counts = useMemo(() => {
    const todoCount = tasks.filter((t) => t.status === "todo").length;
    const inProgressCount = tasks.filter((t) => t.status === "in_progress").length;
    const doneCount = tasks.filter((t) => t.status === "done").length;
    // Base offsets preserve the illustrative wireframe metrics (12, 08, 24) and react live to changes
    return {
      open: 10 + todoCount,
      inProgress: 6 + inProgressCount,
      done: 22 + doneCount,
    };
  }, [tasks]);

  function handleAddTask(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = newTitle.trim();
    if (!trimmed) return;
    const created: DemoTask = {
      id: `t-${Date.now()}`,
      area: newArea,
      title: trimmed,
      assignee: "Você",
      date: "Hoje",
      status: "todo",
      priority: newPriority,
    };
    setTasks((prev) => [created, ...prev]);
    setNewTitle("");
    setIsAdding(false);
  }

  function handleCycleStatus(taskId: string) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId
          ? { ...task, status: NEXT_STATUS[task.status] }
          : task
      )
    );
  }

  return (
    <section id="quadro-demo" className="w-full bg-[#102821]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-[26px] px-6 py-14 md:px-12 lg:px-24 lg:py-[72px]">
        <div className="flex flex-col gap-[9px]">
          <span className="text-[11px] font-semibold leading-[1.44] tracking-[0.99px] text-[#d9fa79]">
            04 / DEMONSTRAÇÃO
          </span>
          <h2 className="font-display text-[34px] font-bold leading-[1.12] tracking-[-1.1px] text-white sm:text-[44px] lg:tracking-[-1.32px]">
            Da primeira tarefa à entrega
          </h2>
          <p className="text-[17px] leading-[1.44] text-[#c0d6c8]">
            Veja como o quadro reúne etapas, prioridades e responsáveis em uma só tela.
          </p>
        </div>

        <div className="flex flex-col gap-[13px] rounded-[20px] bg-[#1c3b30] p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold leading-[1.44] tracking-[0.99px]">
            <span className="text-[#d9fa79]">
              NEXOFLOW / DASHBOARD ILUSTRATIVO
            </span>
            <span className="text-[#c0d6c8]">DADOS FICTÍCIOS · INTERATIVO</span>
          </div>

          <div className="flex flex-col overflow-hidden rounded-[13px] bg-white lg:flex-row">
            {/* Sidebar */}
            <aside className="flex flex-col gap-[14px] bg-[#f4f7f1] px-[14px] py-[20px] lg:w-[186px] lg:shrink-0">
              <div className="flex items-center gap-[7px]">
                <span className="flex items-center justify-center rounded-[6px] bg-[#d9fa79] px-2 py-[5px] text-[17px] font-semibold leading-[1.44] text-[#102821]">
                  N
                </span>
                <span className="font-display text-[19px] font-bold leading-[1.12] text-[#102821]">
                  NexoFlow
                </span>
              </div>

              <div className="flex flex-col gap-[6px] p-[6px] font-semibold leading-[1.44]">
                <span className="text-[10px] text-[#486157]">
                  ESPAÇO DE TRABALHO
                </span>
                <span className="text-[14px] text-[#102821]">
                  Equipe Aurora
                </span>
              </div>

              <nav className="flex flex-row flex-wrap gap-[6px] lg:flex-col">
                {SIDEBAR_ITEMS.map((item) => {
                  const active = activeNav === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setActiveNav(item)}
                      className={`rounded-[6px] p-2 text-left text-[13px] font-semibold leading-[1.44] transition-colors ${
                        active
                          ? "bg-[#e3f2e9] text-[#1b654e]"
                          : "text-[#486157] hover:bg-[#e3f2e9]/50"
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </nav>
            </aside>

            {/* Main dashboard workspace */}
            <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-col gap-[3px]">
                  <span className="text-[11px] font-semibold leading-[1.44] tracking-[0.99px] text-[#1b654e]">
                    PROJETOS / ROTINA DA EQUIPE
                  </span>
                  <h3 className="font-display text-[25px] font-bold leading-[1.12] text-[#102821] sm:text-[29px]">
                    {activeNav}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setIsAdding((prev) => !prev)}
                  className="rounded-[6px] bg-[#d9fa79] px-3 py-[6px] text-[13px] font-semibold leading-[1.44] text-[#102821] transition-colors hover:bg-[#e4fc9a]"
                >
                  {isAdding ? "Cancelar" : "+ Nova tarefa"}
                </button>
              </div>

              {isAdding && (
                <form
                  onSubmit={handleAddTask}
                  className="flex flex-wrap items-end gap-2 rounded-[10px] border border-[#d7e2d9] bg-[#f4f7f1] p-3"
                >
                  <div className="flex min-w-[180px] flex-1 flex-col gap-1">
                    <label
                      htmlFor="demo-task-title"
                      className="text-[11px] font-semibold text-[#486157]"
                    >
                      Título da tarefa
                    </label>
                    <input
                      id="demo-task-title"
                      type="text"
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      placeholder="Ex.: Validar orçamento com cliente"
                      className="rounded-[6px] border border-[#d7e2d9] bg-white px-2.5 py-1.5 text-[13px] text-[#102821] focus:border-[#1b654e] focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label
                      htmlFor="demo-task-area"
                      className="text-[11px] font-semibold text-[#486157]"
                    >
                      Área
                    </label>
                    <select
                      id="demo-task-area"
                      value={newArea}
                      onChange={(e) =>
                        setNewArea(e.target.value as DemoTask["area"])
                      }
                      className="rounded-[6px] border border-[#d7e2d9] bg-white px-2.5 py-1.5 text-[13px] text-[#102821]"
                    >
                      <option value="OPERAÇÕES">OPERAÇÕES</option>
                      <option value="COMERCIAL">COMERCIAL</option>
                      <option value="MARKETING">MARKETING</option>
                      <option value="MÍDIA">MÍDIA</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-1">
                    <label
                      htmlFor="demo-task-priority"
                      className="text-[11px] font-semibold text-[#486157]"
                    >
                      Prioridade
                    </label>
                    <select
                      id="demo-task-priority"
                      value={newPriority}
                      onChange={(e) =>
                        setNewPriority(e.target.value as TaskPriority)
                      }
                      className="rounded-[6px] border border-[#d7e2d9] bg-white px-2.5 py-1.5 text-[13px] text-[#102821]"
                    >
                      <option value="Alta">Alta</option>
                      <option value="Média">Média</option>
                      <option value="Baixa">Baixa</option>
                    </select>
                  </div>
                  <button
                    type="submit"
                    className="rounded-[6px] bg-[#102821] px-3 py-1.5 text-[13px] font-semibold text-white hover:bg-[#1c3b30]"
                  >
                    Adicionar
                  </button>
                </form>
              )}

              {/* Metrics */}
              <div className="grid grid-cols-3 gap-[10px]">
                <div className="flex flex-col gap-[3px] rounded-[8px] border border-[#d7e2d9] bg-[#f4f7f1] px-[13px] py-[10px]">
                  <span className="text-[12px] font-semibold leading-[1.44] text-[#486157]">
                    Em aberto
                  </span>
                  <span className="font-display text-[25px] font-bold leading-[1.12] text-[#102821]">
                    {String(counts.open).padStart(2, "0")}
                  </span>
                </div>
                <div className="flex flex-col gap-[3px] rounded-[8px] border border-[#d7e2d9] bg-[#f4f7f1] px-[13px] py-[10px]">
                  <span className="text-[12px] font-semibold leading-[1.44] text-[#486157]">
                    Em andamento
                  </span>
                  <span className="font-display text-[25px] font-bold leading-[1.12] text-[#102821]">
                    {String(counts.inProgress).padStart(2, "0")}
                  </span>
                </div>
                <div className="flex flex-col gap-[3px] rounded-[8px] border border-[#d7e2d9] bg-[#f4f7f1] px-[13px] py-[10px]">
                  <span className="text-[12px] font-semibold leading-[1.44] text-[#486157]">
                    Concluídas
                  </span>
                  <span className="font-display text-[25px] font-bold leading-[1.12] text-[#102821]">
                    {String(counts.done).padStart(2, "0")}
                  </span>
                </div>
              </div>

              {/* Filters */}
              <div className="flex flex-wrap items-center gap-2 text-[12px] font-semibold leading-[1.44]">
                <span className="text-[#486157]">Exibindo:</span>
                <label className="inline-flex items-center gap-1 rounded-[6px] bg-[#f4f7f1] px-2 py-[5px] text-[#102821]">
                  <span>Projeto:</span>
                  <select
                    aria-label="Filtrar por projeto"
                    value={selectedArea}
                    onChange={(e) => setSelectedArea(e.target.value)}
                    className="cursor-pointer bg-transparent font-semibold text-[#102821] focus:outline-none"
                  >
                    {AREAS.map((area) => (
                      <option key={area} value={area}>
                        {area}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="inline-flex items-center gap-1 rounded-[6px] bg-[#f4f7f1] px-2 py-[5px] text-[#102821]">
                  <span>Prioridade:</span>
                  <select
                    aria-label="Filtrar por prioridade"
                    value={selectedPriority}
                    onChange={(e) => setSelectedPriority(e.target.value)}
                    className="cursor-pointer bg-transparent font-semibold text-[#102821] focus:outline-none"
                  >
                    {PRIORITIES.map((prio) => (
                      <option key={prio} value={prio}>
                        {prio}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              {/* Kanban columns */}
              <div className="grid grid-cols-1 gap-[10px] md:grid-cols-3">
                {columns.map((col) => {
                  const colTasks = filteredTasks.filter(
                    (t) => t.status === col.key
                  );
                  return (
                    <div
                      key={col.key}
                      className={`flex flex-col gap-2 rounded-[10px] p-[10px] ${col.bg}`}
                    >
                      <div className="flex items-center justify-between font-semibold leading-[1.44]">
                        <span className="text-[13px] text-[#102821]">
                          {col.title}
                        </span>
                        <span className="text-[12px] text-[#486157]">
                          {String(colTasks.length).padStart(2, "0")}
                        </span>
                      </div>

                      {colTasks.length === 0 ? (
                        <div className="rounded-[7px] border border-dashed border-[#d7e2d9] bg-white/60 p-3 text-center text-[12px] text-[#486157]">
                          Nenhuma tarefa neste filtro.
                        </div>
                      ) : (
                        colTasks.map((task) => (
                          <button
                            key={task.id}
                            type="button"
                            onClick={() => handleCycleStatus(task.id)}
                            title="Clique para mover para a próxima etapa"
                            className="flex w-full flex-col gap-[7px] rounded-[7px] border border-[#d7e2d9] bg-white p-[10px] text-left transition-colors hover:border-[#1b654e]"
                          >
                            <span className="text-[10px] font-semibold leading-[1.44] text-[#1b654e]">
                              {task.area}
                            </span>
                            <span className="text-[13px] font-semibold leading-[1.44] text-[#102821]">
                              {task.title}
                            </span>
                            <div className="flex w-full items-center justify-between gap-2">
                              <span className="text-[11px] leading-[1.44] tracking-[0.99px] text-[#486157]">
                                {task.assignee} · {task.date}
                              </span>
                              <span
                                className={`rounded-[6px] px-2 py-[5px] text-[10px] font-semibold leading-[1.44] ${priorityBadgeClass(
                                  task.priority,
                                  task.status
                                )}`}
                              >
                                {task.status === "done" ? "Feita" : task.priority}
                              </span>
                            </div>
                          </button>
                        ))
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
