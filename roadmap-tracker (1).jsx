import { useState, useEffect } from "react";

const STACK_COLORS = {
  "SQL": { bg: "#1e3a5f", text: "#60a5fa" },
  "PostgreSQL": { bg: "#1e3a5f", text: "#60a5fa" },
  "Python": { bg: "#1a3a2a", text: "#4ade80" },
  "Pandas": { bg: "#1a3a2a", text: "#4ade80" },
  "NumPy": { bg: "#1a3a2a", text: "#4ade80" },
  "Linux": { bg: "#2a1a3a", text: "#c084fc" },
  "Bash": { bg: "#2a1a3a", text: "#c084fc" },
  "Git": { bg: "#3a1a1a", text: "#f87171" },
  "GitHub": { bg: "#3a1a1a", text: "#f87171" },
  "Airflow": { bg: "#1a2e3a", text: "#38bdf8" },
  "Docker": { bg: "#1a2e3a", text: "#38bdf8" },
  "dbt": { bg: "#2a2a1a", text: "#facc15" },
  "BigQuery": { bg: "#1a2a3a", text: "#818cf8" },
  "GCP": { bg: "#1a2a3a", text: "#818cf8" },
  "AWS": { bg: "#2a1a1a", text: "#fb923c" },
  "S3": { bg: "#2a1a1a", text: "#fb923c" },
  "PySpark": { bg: "#1a3a3a", text: "#2dd4bf" },
  "Spark": { bg: "#1a3a3a", text: "#2dd4bf" },
  "Kafka": { bg: "#2a1a2a", text: "#e879f9" },
  "psycopg2": { bg: "#1e3a5f", text: "#60a5fa" },
  "requests": { bg: "#1a3a2a", text: "#4ade80" },
  "ETL": { bg: "#1a1a2a", text: "#94a3b8" },
  "CI/CD": { bg: "#3a1a1a", text: "#f87171" },
  "IAM": { bg: "#2a1a1a", text: "#fb923c" },
  "Leetcode": { bg: "#1a1a1a", text: "#94a3b8" },
  "StrataScratch": { bg: "#1a1a1a", text: "#94a3b8" },
};

const PHASES = [
  {
    id: "phase1", title: "Fase 1 — Base Técnica", subtitle: "Meses 1–2", color: "#F59E0B", bg: "#FEF3C7",
    weeks: [
      {
        id: "w1", title: "Semana 1", topic: "SQL Avançado — Parte 1",
        days: [
          { label: "Seg", task: "Window Functions (ROW_NUMBER, RANK)", stacks: ["SQL", "PostgreSQL"] },
          { label: "Ter", task: "PARTITION BY e ORDER BY em Window Functions", stacks: ["SQL", "PostgreSQL"] },
          { label: "Qua", task: "CTEs (WITH statements)", stacks: ["SQL"] },
          { label: "Qui", task: "Subqueries avançadas", stacks: ["SQL"] },
          { label: "Sex", task: "Exercícios práticos no Leetcode", stacks: ["SQL", "Leetcode"] },
          { label: "Sáb", task: "Mini projeto: CTEs + Window Functions", stacks: ["SQL", "PostgreSQL"] },
          { label: "Dom", task: "Revisão + anotar dúvidas", stacks: [] },
        ]
      },
      {
        id: "w2", title: "Semana 2", topic: "SQL Avançado — Parte 2",
        days: [
          { label: "Seg", task: "Indexes e performance de queries", stacks: ["SQL", "PostgreSQL"] },
          { label: "Ter", task: "Stored Procedures e Views", stacks: ["SQL", "PostgreSQL"] },
          { label: "Qua", task: "Transações e ACID", stacks: ["SQL", "PostgreSQL"] },
          { label: "Qui", task: "Modelagem relacional e normalização", stacks: ["SQL"] },
          { label: "Sex", task: "Exercícios avançados no StrataScratch", stacks: ["SQL", "StrataScratch"] },
          { label: "Sáb", task: "Mini projeto: banco PostgreSQL local", stacks: ["PostgreSQL"] },
          { label: "Dom", task: "Revisão + subir no GitHub", stacks: ["Git", "GitHub"] },
        ]
      },
      {
        id: "w3", title: "Semana 3", topic: "Python para Pipelines — Parte 1",
        days: [
          { label: "Seg", task: "Pandas: leitura e exploração de dados", stacks: ["Python", "Pandas"] },
          { label: "Ter", task: "Pandas: filtros, groupby e agregações", stacks: ["Python", "Pandas"] },
          { label: "Qua", task: "Pandas: merge e joins de DataFrames", stacks: ["Python", "Pandas"] },
          { label: "Qui", task: "Leitura de APIs com requests", stacks: ["Python", "requests"] },
          { label: "Sex", task: "Coletar dados de APIs + salvar CSV/JSON", stacks: ["Python", "requests"] },
          { label: "Sáb", task: "Mini projeto: API pública → CSV local", stacks: ["Python", "Pandas"] },
          { label: "Dom", task: "Revisão + publicar no GitHub", stacks: ["Git", "GitHub"] },
        ]
      },
      {
        id: "w4", title: "Semana 4", topic: "Python para Pipelines — Parte 2",
        days: [
          { label: "Seg", task: "Funções, módulos e organização de código", stacks: ["Python"] },
          { label: "Ter", task: "Tratamento de erros e logging", stacks: ["Python"] },
          { label: "Qua", task: "Conexão Python + PostgreSQL (psycopg2)", stacks: ["Python", "psycopg2", "PostgreSQL"] },
          { label: "Qui", task: "Inserir e consultar dados via Python", stacks: ["Python", "psycopg2"] },
          { label: "Sex", task: "Automatizar pipeline ETL simples", stacks: ["Python", "ETL"] },
          { label: "Sáb", task: "Mini projeto: ETL (API → Python → PostgreSQL)", stacks: ["Python", "ETL", "PostgreSQL"] },
          { label: "Dom", task: "Documentar projeto no GitHub", stacks: ["GitHub"] },
        ]
      },
      {
        id: "w5", title: "Semana 5", topic: "Linux + Terminal",
        days: [
          { label: "Seg", task: "Navegação no terminal (ls, cd, mkdir, rm)", stacks: ["Linux", "Bash"] },
          { label: "Ter", task: "Permissões de arquivos e usuários", stacks: ["Linux"] },
          { label: "Qua", task: "Pipes, redirecionamentos e grep", stacks: ["Linux", "Bash"] },
          { label: "Qui", task: "Scripts bash básicos", stacks: ["Bash"] },
          { label: "Sex", task: "Cron jobs para agendamento de tarefas", stacks: ["Linux", "Bash"] },
          { label: "Sáb", task: "Mini projeto: script bash que roda pipeline Python", stacks: ["Bash", "Python"] },
          { label: "Dom", task: "Revisão geral", stacks: [] },
        ]
      },
      {
        id: "w6", title: "Semana 6", topic: "Git + GitHub",
        days: [
          { label: "Seg", task: "Git init, add, commit, status", stacks: ["Git"] },
          { label: "Ter", task: "Branches, merge e resolução de conflitos", stacks: ["Git"] },
          { label: "Qua", task: "GitHub: push, pull, pull requests", stacks: ["Git", "GitHub"] },
          { label: "Qui", task: ".gitignore e README profissional", stacks: ["GitHub"] },
          { label: "Sex", task: "GitHub Actions (intro a CI/CD)", stacks: ["GitHub", "CI/CD"] },
          { label: "Sáb", task: "Organizar todos os projetos com README", stacks: ["GitHub"] },
          { label: "Dom", task: "Perfil GitHub atualizado", stacks: ["GitHub"] },
        ]
      },
      {
        id: "w7", title: "Semana 7", topic: "PostgreSQL Avançado — Parte 1",
        days: [
          { label: "Seg", task: "Instalar e configurar PostgreSQL local", stacks: ["PostgreSQL"] },
          { label: "Ter", task: "Modelagem de Data Warehouse (Star Schema)", stacks: ["SQL", "PostgreSQL"] },
          { label: "Qua", task: "Criar tabelas fato e dimensão", stacks: ["SQL", "PostgreSQL"] },
          { label: "Qui", task: "Carga de dados em lote (COPY, INSERT bulk)", stacks: ["PostgreSQL", "ETL"] },
          { label: "Sex", task: "Otimização de queries e EXPLAIN ANALYZE", stacks: ["SQL", "PostgreSQL"] },
          { label: "Sáb", task: "Mini projeto: modelar DW com dataset Olist", stacks: ["PostgreSQL", "SQL"] },
          { label: "Dom", task: "Revisão + subir modelo no GitHub", stacks: ["GitHub"] },
        ]
      },
      {
        id: "w8", title: "Semana 8", topic: "PostgreSQL Avançado — Parte 2",
        days: [
          { label: "Seg", task: "Revisão e consolidação do PostgreSQL", stacks: ["PostgreSQL"] },
          { label: "Ter", task: "Praticar modelagem de dados complexa", stacks: ["SQL", "PostgreSQL"] },
          { label: "Qua", task: "Otimização avançada de queries", stacks: ["SQL", "PostgreSQL"] },
          { label: "Qui", task: "Triggers e funções no PostgreSQL", stacks: ["PostgreSQL"] },
          { label: "Sex", task: "Exercícios de modelagem no StrataScratch", stacks: ["SQL", "StrataScratch"] },
          { label: "Sáb", task: "Finalizar e documentar projeto da Fase 1", stacks: ["PostgreSQL", "GitHub"] },
          { label: "Dom", task: "Revisão geral da Fase 1", stacks: [] },
        ]
      },
    ]
  },
  {
    id: "phase2", title: "Fase 2 — Ferramentas de Engenharia", subtitle: "Meses 3–4", color: "#EF4444", bg: "#FEE2E2",
    weeks: [
      {
        id: "w9", title: "Semana 9", topic: "Apache Airflow — Parte 1",
        days: [
          { label: "Seg", task: "O que é orquestração? Conceitos do Airflow", stacks: ["Airflow"] },
          { label: "Ter", task: "Instalar Airflow com Docker", stacks: ["Airflow", "Docker"] },
          { label: "Qua", task: "Criar primeira DAG simples", stacks: ["Airflow", "Python"] },
          { label: "Qui", task: "BashOperator e PythonOperator", stacks: ["Airflow", "Python", "Bash"] },
          { label: "Sex", task: "Agendamento de DAGs e dependências", stacks: ["Airflow"] },
          { label: "Sáb", task: "Mini projeto: DAG executando pipeline ETL", stacks: ["Airflow", "ETL", "Python"] },
          { label: "Dom", task: "Revisão + subir DAG no GitHub", stacks: ["GitHub"] },
        ]
      },
      {
        id: "w10", title: "Semana 10", topic: "Apache Airflow — Parte 2",
        days: [
          { label: "Seg", task: "XComs: comunicação entre tasks", stacks: ["Airflow"] },
          { label: "Ter", task: "Connections e variáveis no Airflow", stacks: ["Airflow"] },
          { label: "Qua", task: "Sensores e operadores externos", stacks: ["Airflow"] },
          { label: "Qui", task: "Monitoramento e alertas", stacks: ["Airflow"] },
          { label: "Sex", task: "Boas práticas de DAGs em produção", stacks: ["Airflow"] },
          { label: "Sáb", task: "Mini projeto: DAG completo com logs e alertas", stacks: ["Airflow", "Python"] },
          { label: "Dom", task: "Revisão", stacks: [] },
        ]
      },
      {
        id: "w11", title: "Semana 11", topic: "Apache Airflow — Parte 3",
        days: [
          { label: "Seg", task: "TaskGroups e DAGs dinâmicas", stacks: ["Airflow"] },
          { label: "Ter", task: "Backfill e reprocessamento de dados", stacks: ["Airflow"] },
          { label: "Qua", task: "Integrar Airflow com PostgreSQL", stacks: ["Airflow", "PostgreSQL"] },
          { label: "Qui", task: "Testes de DAGs", stacks: ["Airflow", "Python"] },
          { label: "Sex", task: "Exercícios e casos reais de Airflow", stacks: ["Airflow"] },
          { label: "Sáb", task: "Projeto: pipeline Airflow completo", stacks: ["Airflow", "ETL", "Python"] },
          { label: "Dom", task: "Documentar + subir no GitHub", stacks: ["GitHub"] },
        ]
      },
      {
        id: "w12", title: "Semana 12", topic: "Docker — Parte 1",
        days: [
          { label: "Seg", task: "O que é Docker? Containers vs VMs", stacks: ["Docker"] },
          { label: "Ter", task: "Instalar Docker + primeiros comandos", stacks: ["Docker", "Linux"] },
          { label: "Qua", task: "Criar Dockerfile para projeto Python", stacks: ["Docker", "Python"] },
          { label: "Qui", task: "Docker Compose para múltiplos serviços", stacks: ["Docker"] },
          { label: "Sex", task: "Dockerizar pipeline ETL Python + PostgreSQL", stacks: ["Docker", "Python", "PostgreSQL"] },
          { label: "Sáb", task: "Mini projeto: pipeline ETL em container Docker", stacks: ["Docker", "ETL"] },
          { label: "Dom", task: "Revisão + subir no GitHub", stacks: ["GitHub"] },
        ]
      },
      {
        id: "w13", title: "Semana 13", topic: "Docker — Parte 2",
        days: [
          { label: "Seg", task: "Volumes e redes no Docker", stacks: ["Docker"] },
          { label: "Ter", task: "Docker Registry e imagens customizadas", stacks: ["Docker"] },
          { label: "Qua", task: "Docker Compose avançado", stacks: ["Docker"] },
          { label: "Qui", task: "Orquestrar Airflow + PostgreSQL com Docker Compose", stacks: ["Docker", "Airflow", "PostgreSQL"] },
          { label: "Sex", task: "Boas práticas de Docker em produção", stacks: ["Docker"] },
          { label: "Sáb", task: "Projeto: stack completa com Docker Compose", stacks: ["Docker", "Airflow"] },
          { label: "Dom", task: "Revisão", stacks: [] },
        ]
      },
      {
        id: "w14", title: "Semana 14", topic: "dbt — Parte 1",
        days: [
          { label: "Seg", task: "O que é dbt? ELT vs ETL", stacks: ["dbt", "ETL"] },
          { label: "Ter", task: "Instalar dbt + conectar ao PostgreSQL", stacks: ["dbt", "PostgreSQL"] },
          { label: "Qua", task: "Criar primeiros models no dbt", stacks: ["dbt", "SQL"] },
          { label: "Qui", task: "Tests e documentação no dbt", stacks: ["dbt"] },
          { label: "Sex", task: "dbt com Jinja e macros", stacks: ["dbt", "Python"] },
          { label: "Sáb", task: "Mini projeto: transformar dados Olist com dbt", stacks: ["dbt", "SQL"] },
          { label: "Dom", task: "Subir projeto dbt no GitHub", stacks: ["GitHub"] },
        ]
      },
      {
        id: "w15", title: "Semana 15", topic: "dbt — Parte 2",
        days: [
          { label: "Seg", task: "Sources e freshness no dbt", stacks: ["dbt"] },
          { label: "Ter", task: "Seeds e snapshots no dbt", stacks: ["dbt"] },
          { label: "Qua", task: "dbt Cloud: deploy e agendamento", stacks: ["dbt", "GCP"] },
          { label: "Qui", task: "Integrar dbt com Airflow", stacks: ["dbt", "Airflow"] },
          { label: "Sex", task: "Boas práticas de modelagem com dbt", stacks: ["dbt", "SQL"] },
          { label: "Sáb", task: "Projeto: pipeline completo dbt + Airflow", stacks: ["dbt", "Airflow", "ETL"] },
          { label: "Dom", task: "Revisão geral", stacks: [] },
        ]
      },
      {
        id: "w16", title: "Semana 16", topic: "BigQuery na Prática",
        days: [
          { label: "Seg", task: "Criar conta GCP + ativar BigQuery Sandbox", stacks: ["GCP", "BigQuery"] },
          { label: "Ter", task: "Carregar dados no BigQuery", stacks: ["BigQuery", "ETL"] },
          { label: "Qua", task: "Queries SQL no BigQuery", stacks: ["BigQuery", "SQL"] },
          { label: "Qui", task: "Conectar dbt ao BigQuery", stacks: ["dbt", "BigQuery"] },
          { label: "Sex", task: "Carregar dados via Python no BigQuery", stacks: ["Python", "BigQuery", "GCP"] },
          { label: "Sáb", task: "Mini projeto: ETL → BigQuery → dbt", stacks: ["BigQuery", "dbt", "ETL"] },
          { label: "Dom", task: "Revisão da Fase 2", stacks: [] },
        ]
      },
    ]
  },
  {
    id: "phase3", title: "Fase 3 — Cloud + Spark", subtitle: "Meses 5–6", color: "#3B82F6", bg: "#DBEAFE",
    weeks: [
      {
        id: "w17", title: "Semana 17", topic: "AWS / GCP — Parte 1",
        days: [
          { label: "Seg", task: "Conceitos de Cloud (regiões, serviços, IAM)", stacks: ["AWS", "GCP", "IAM"] },
          { label: "Ter", task: "S3 / GCS: armazenamento de dados na nuvem", stacks: ["AWS", "S3", "GCP"] },
          { label: "Qua", task: "Lambda / Cloud Functions para automação", stacks: ["AWS", "GCP"] },
          { label: "Qui", task: "RDS / Cloud SQL: banco de dados gerenciado", stacks: ["AWS", "PostgreSQL"] },
          { label: "Sex", task: "IAM: permissões e segurança na nuvem", stacks: ["AWS", "IAM", "GCP"] },
          { label: "Sáb", task: "Mini projeto: pipeline que salva dados no S3/GCS", stacks: ["Python", "S3", "GCP", "ETL"] },
          { label: "Dom", task: "Revisão", stacks: [] },
        ]
      },
      {
        id: "w18", title: "Semana 18", topic: "AWS / GCP — Parte 2",
        days: [
          { label: "Seg", task: "Glue / Dataflow: serviços de ETL na nuvem", stacks: ["AWS", "GCP", "ETL"] },
          { label: "Ter", task: "Step Functions / Cloud Workflows", stacks: ["AWS", "GCP"] },
          { label: "Qua", task: "Monitoramento com CloudWatch / Cloud Monitoring", stacks: ["AWS", "GCP"] },
          { label: "Qui", task: "Custo e otimização de recursos Cloud", stacks: ["AWS", "GCP"] },
          { label: "Sex", task: "Exercícios práticos na nuvem", stacks: ["AWS", "GCP"] },
          { label: "Sáb", task: "Projeto: pipeline ETL completo na nuvem", stacks: ["AWS", "GCP", "ETL", "Python"] },
          { label: "Dom", task: "Revisão", stacks: [] },
        ]
      },
      {
        id: "w19", title: "Semana 19", topic: "PySpark — Parte 1",
        days: [
          { label: "Seg", task: "O que é Spark? Por que usar em dados?", stacks: ["Spark", "PySpark"] },
          { label: "Ter", task: "Instalar PySpark + primeiro script", stacks: ["PySpark", "Python"] },
          { label: "Qua", task: "RDDs e DataFrames no Spark", stacks: ["PySpark"] },
          { label: "Qui", task: "Transformações e ações no Spark", stacks: ["PySpark", "Python"] },
          { label: "Sex", task: "Spark SQL para consultas em grandes volumes", stacks: ["PySpark", "SQL"] },
          { label: "Sáb", task: "Mini projeto: processar NYC Taxi com PySpark", stacks: ["PySpark", "Python"] },
          { label: "Dom", task: "Revisão + subir no GitHub", stacks: ["GitHub"] },
        ]
      },
      {
        id: "w20", title: "Semana 20", topic: "PySpark — Parte 2",
        days: [
          { label: "Seg", task: "Particionamento e otimização no Spark", stacks: ["PySpark"] },
          { label: "Ter", task: "Spark Streaming (introdução)", stacks: ["PySpark", "Kafka"] },
          { label: "Qua", task: "Integrar PySpark com Cloud Storage", stacks: ["PySpark", "S3", "GCP"] },
          { label: "Qui", task: "Delta Lake: conceitos básicos", stacks: ["PySpark", "Spark"] },
          { label: "Sex", task: "Boas práticas de performance no Spark", stacks: ["PySpark"] },
          { label: "Sáb", task: "Projeto: pipeline PySpark + Cloud Storage", stacks: ["PySpark", "S3", "ETL"] },
          { label: "Dom", task: "Revisão", stacks: [] },
        ]
      },
      {
        id: "w21", title: "Semana 21", topic: "Kafka — Streaming",
        days: [
          { label: "Seg", task: "O que é streaming de dados? Kafka vs batch", stacks: ["Kafka"] },
          { label: "Ter", task: "Instalar Kafka com Docker", stacks: ["Kafka", "Docker"] },
          { label: "Qua", task: "Producers e Consumers no Kafka", stacks: ["Kafka"] },
          { label: "Qui", task: "Kafka + Python (kafka-python)", stacks: ["Kafka", "Python"] },
          { label: "Sex", task: "Pipeline simples com Kafka + PostgreSQL", stacks: ["Kafka", "PostgreSQL", "Python"] },
          { label: "Sáb", task: "Mini projeto: simulador de eventos em tempo real", stacks: ["Kafka", "Python"] },
          { label: "Dom", task: "Revisão", stacks: [] },
        ]
      },
      {
        id: "w22", title: "Semana 22", topic: "Projeto Final — Construção",
        days: [
          { label: "Seg", task: "Definir arquitetura do projeto final", stacks: ["ETL", "Docker"] },
          { label: "Ter", task: "Configurar ambiente (Docker + Cloud)", stacks: ["Docker", "GCP", "AWS"] },
          { label: "Qua", task: "Ingestão de dados (NYC Taxi Dataset)", stacks: ["Python", "ETL", "S3"] },
          { label: "Qui", task: "Transformações com dbt", stacks: ["dbt", "BigQuery", "SQL"] },
          { label: "Sex", task: "Orquestração com Airflow", stacks: ["Airflow", "Docker"] },
          { label: "Sáb", task: "Integrar todos os componentes", stacks: ["Airflow", "dbt", "BigQuery"] },
          { label: "Dom", task: "Testes e ajustes", stacks: ["Python", "SQL"] },
        ]
      },
      {
        id: "w23", title: "Semana 23", topic: "Projeto Final — Documentação",
        days: [
          { label: "Seg", task: "Escrever README completo do projeto", stacks: ["GitHub"] },
          { label: "Ter", task: "Criar diagrama de arquitetura", stacks: ["GitHub"] },
          { label: "Qua", task: "Publicar no GitHub com documentação", stacks: ["GitHub", "CI/CD"] },
          { label: "Qui", task: "Gravar vídeo de demonstração (opcional)", stacks: [] },
          { label: "Sex", task: "Compartilhar no LinkedIn", stacks: [] },
          { label: "Sáb", task: "Revisar e polir projeto", stacks: ["GitHub"] },
          { label: "Dom", task: "Publicar artigo no Medium sobre o projeto", stacks: [] },
        ]
      },
      {
        id: "w24", title: "Semana 24", topic: "Entrevistas + Vagas",
        days: [
          { label: "Seg", task: "Praticar SQL avançado no StrataScratch", stacks: ["SQL", "StrataScratch"] },
          { label: "Ter", task: "Praticar Python para dados no HackerRank", stacks: ["Python"] },
          { label: "Qua", task: "Simular entrevista técnica (conceitos DE)", stacks: ["Airflow", "dbt", "Spark"] },
          { label: "Qui", task: "Otimizar LinkedIn + currículo", stacks: [] },
          { label: "Sex", task: "Candidatar a 5 vagas júnior", stacks: [] },
          { label: "Sáb", task: "Networking: conectar com DEs no LinkedIn", stacks: [] },
          { label: "Dom", task: "🎉 Você chegou ao fim do roteiro!", stacks: [] },
        ]
      },
    ]
  }
];

const STORAGE_KEY = "de_roadmap_progress_v2";

function StackBadge({ name }) {
  const style = STACK_COLORS[name] || { bg: "#1a1a2a", text: "#94a3b8" };
  return (
    <span style={{
      display: "inline-block", background: style.bg, color: style.text,
      fontSize: 10, fontWeight: 700, padding: "2px 7px", borderRadius: 99,
      letterSpacing: 0.5, border: `1px solid ${style.text}22`
    }}>{name}</span>
  );
}

export default function RoadmapTracker() {
  const [progress, setProgress] = useState({});
  const [activePhase, setActivePhase] = useState("phase1");
  const [activeWeek, setActiveWeek] = useState("w1");
  const [loading, setLoading] = useState(true);
  const [saved, setSaved] = useState(false);

  useEffect(() => { loadProgress(); }, []);

  const loadProgress = async () => {
    try {
      const result = await window.storage.get(STORAGE_KEY);
      if (result) setProgress(JSON.parse(result.value));
    } catch (e) {}
    setLoading(false);
  };

  const saveProgress = async (newProgress) => {
    try {
      await window.storage.set(STORAGE_KEY, JSON.stringify(newProgress));
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (e) {}
  };

  const toggleDay = (weekId, dayIdx) => {
    const key = `${weekId}_${dayIdx}`;
    const newProgress = { ...progress, [key]: !progress[key] };
    setProgress(newProgress);
    saveProgress(newProgress);
  };

  const getWeekCompletion = (week) => {
    const done = week.days.filter((_, i) => progress[`${week.id}_${i}`]).length;
    return { done, total: week.days.length, pct: Math.round((done / week.days.length) * 100) };
  };

  const getPhaseCompletion = (phase) => {
    const allDays = phase.weeks.flatMap((w) => w.days.map((_, di) => `${w.id}_${di}`));
    const done = allDays.filter(k => progress[k]).length;
    return { done, total: allDays.length, pct: Math.round((done / allDays.length) * 100) };
  };

  const getTotalCompletion = () => {
    const allDays = PHASES.flatMap(p => p.weeks.flatMap((w) => w.days.map((_, di) => `${w.id}_${di}`)));
    const done = allDays.filter(k => progress[k]).length;
    return { done, total: allDays.length, pct: Math.round((done / allDays.length) * 100) };
  };

  const currentPhase = PHASES.find(p => p.id === activePhase);
  const currentWeek = currentPhase?.weeks.find(w => w.id === activeWeek);
  const total = getTotalCompletion();

  if (loading) return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100vh", background: "#0F172A", color: "#94A3B8", fontFamily: "Inter, sans-serif" }}>
      Carregando seu progresso...
    </div>
  );

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", background: "#0F172A", minHeight: "100vh", color: "#E2E8F0" }}>

      {/* Header */}
      <div style={{ background: "linear-gradient(135deg, #1E293B 0%, #0F172A 100%)", borderBottom: "1px solid #1E293B", padding: "24px 20px 20px" }}>
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
            <div>
              <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: 3, color: "#3B82F6", textTransform: "uppercase", margin: 0 }}>Roteiro de Estudos</p>
              <h1 style={{ fontSize: 22, fontWeight: 800, margin: "4px 0 0", color: "#F1F5F9" }}>Engenheiro de Dados Júnior</h1>
            </div>
            {saved && (
              <div style={{ background: "#064E3B", border: "1px solid #10B981", borderRadius: 8, padding: "6px 12px", fontSize: 12, color: "#34D399", fontWeight: 600 }}>✓ Salvo</div>
            )}
          </div>
          <div style={{ background: "#1E293B", borderRadius: 12, padding: "14px 16px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <span style={{ fontSize: 13, color: "#94A3B8", fontWeight: 500 }}>Progresso geral</span>
              <span style={{ fontSize: 13, fontWeight: 700, color: "#F1F5F9" }}>{total.done}/{total.total} dias • {total.pct}%</span>
            </div>
            <div style={{ background: "#0F172A", borderRadius: 99, height: 8, overflow: "hidden" }}>
              <div style={{ width: `${total.pct}%`, height: "100%", background: "linear-gradient(90deg, #3B82F6, #8B5CF6)", borderRadius: 99, transition: "width 0.4s ease" }} />
            </div>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 720, margin: "0 auto", padding: "20px" }}>

        {/* Phase selector */}
        <div style={{ display: "flex", gap: 10, marginBottom: 20, overflowX: "auto", paddingBottom: 4 }}>
          {PHASES.map(phase => {
            const pc = getPhaseCompletion(phase);
            const isActive = activePhase === phase.id;
            return (
              <button key={phase.id} onClick={() => { setActivePhase(phase.id); setActiveWeek(phase.weeks[0].id); }}
                style={{ flex: "0 0 auto", background: isActive ? phase.color : "#1E293B", border: isActive ? "none" : "1px solid #334155", borderRadius: 10, padding: "10px 16px", cursor: "pointer", textAlign: "left", minWidth: 160, transition: "all 0.2s" }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: isActive ? "rgba(0,0,0,0.6)" : "#64748B", textTransform: "uppercase", letterSpacing: 1 }}>{phase.subtitle}</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: isActive ? "#000" : "#E2E8F0", marginTop: 2 }}>{phase.title.split("—")[1]?.trim()}</div>
                <div style={{ fontSize: 11, color: isActive ? "rgba(0,0,0,0.5)" : "#94A3B8", marginTop: 4 }}>{pc.pct}% concluído</div>
              </button>
            );
          })}
        </div>

        {/* Week selector */}
        <div style={{ display: "flex", gap: 8, marginBottom: 20, overflowX: "auto", paddingBottom: 4 }}>
          {currentPhase?.weeks.map(week => {
            const wc = getWeekCompletion(week);
            const isActive = activeWeek === week.id;
            return (
              <button key={week.id} onClick={() => setActiveWeek(week.id)}
                style={{ flex: "0 0 auto", background: isActive ? "#1E293B" : "transparent", border: isActive ? `2px solid ${currentPhase.color}` : "2px solid #1E293B", borderRadius: 8, padding: "8px 14px", cursor: "pointer", transition: "all 0.2s" }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: isActive ? currentPhase.color : "#64748B" }}>{week.title}</div>
                <div style={{ fontSize: 11, color: isActive ? "#94A3B8" : "#475569", marginTop: 2 }}>{wc.done}/{wc.total}</div>
              </button>
            );
          })}
        </div>

        {/* Current week */}
        {currentWeek && (() => {
          const wc = getWeekCompletion(currentWeek);
          return (
            <div style={{ background: "#1E293B", borderRadius: 16, overflow: "hidden", border: "1px solid #334155" }}>
              <div style={{ background: currentPhase.color, padding: "16px 20px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 700, color: "rgba(0,0,0,0.5)", textTransform: "uppercase", letterSpacing: 2 }}>{currentWeek.title}</div>
                    <div style={{ fontSize: 17, fontWeight: 800, color: "#000", marginTop: 2 }}>{currentWeek.topic}</div>
                  </div>
                  <div style={{ background: "rgba(0,0,0,0.15)", borderRadius: 8, padding: "6px 12px", textAlign: "center" }}>
                    <div style={{ fontSize: 20, fontWeight: 800, color: "#000" }}>{wc.pct}%</div>
                    <div style={{ fontSize: 10, color: "rgba(0,0,0,0.5)" }}>{wc.done}/{wc.total} dias</div>
                  </div>
                </div>
                <div style={{ background: "rgba(0,0,0,0.2)", borderRadius: 99, height: 4, marginTop: 12, overflow: "hidden" }}>
                  <div style={{ width: `${wc.pct}%`, height: "100%", background: "rgba(255,255,255,0.8)", borderRadius: 99, transition: "width 0.3s" }} />
                </div>
              </div>

              <div style={{ padding: "12px" }}>
                {currentWeek.days.map((day, idx) => {
                  const key = `${currentWeek.id}_${idx}`;
                  const done = !!progress[key];
                  return (
                    <div key={idx} onClick={() => toggleDay(currentWeek.id, idx)}
                      style={{ display: "flex", alignItems: "flex-start", gap: 14, padding: "13px 12px", borderRadius: 10, marginBottom: 6, cursor: "pointer", background: done ? "rgba(59,130,246,0.08)" : "transparent", border: done ? "1px solid rgba(59,130,246,0.2)" : "1px solid transparent", transition: "all 0.15s" }}>
                      <div style={{ width: 36, height: 36, borderRadius: 8, background: done ? currentPhase.color : "#0F172A", border: done ? "none" : "2px solid #334155", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 2, transition: "all 0.2s" }}>
                        {done ? <span style={{ fontSize: 16 }}>✓</span> : <span style={{ fontSize: 11, fontWeight: 700, color: "#475569" }}>{day.label}</span>}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 11, fontWeight: 700, color: done ? currentPhase.color : "#475569", textTransform: "uppercase", letterSpacing: 1 }}>{day.label}</div>
                        <div style={{ fontSize: 14, color: done ? "#94A3B8" : "#CBD5E1", marginTop: 1, textDecoration: done ? "line-through" : "none" }}>{day.task}</div>
                        {day.stacks && day.stacks.length > 0 && (
                          <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginTop: 7 }}>
                            {day.stacks.map(s => <StackBadge key={s} name={s} />)}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })()}

        {/* Phase overview */}
        <div style={{ marginTop: 20, background: "#1E293B", borderRadius: 16, padding: "16px", border: "1px solid #334155" }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: "#64748B", textTransform: "uppercase", letterSpacing: 2, marginBottom: 12 }}>Visão geral da fase</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
            {currentPhase?.weeks.map(week => {
              const wc = getWeekCompletion(week);
              const isActive = week.id === activeWeek;
              return (
                <div key={week.id} onClick={() => setActiveWeek(week.id)}
                  style={{ borderRadius: 8, padding: "10px 8px", background: "#0F172A", border: isActive ? `2px solid ${currentPhase.color}` : "2px solid transparent", cursor: "pointer", textAlign: "center" }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: currentPhase.color }}>{wc.pct}%</div>
                  <div style={{ fontSize: 10, color: "#475569", marginTop: 2 }}>{week.title}</div>
                  <div style={{ background: "#1E293B", borderRadius: 99, height: 3, marginTop: 6, overflow: "hidden" }}>
                    <div style={{ width: `${wc.pct}%`, height: "100%", background: currentPhase.color, transition: "width 0.3s" }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div style={{ textAlign: "center", fontSize: 11, color: "#334155", marginTop: 20, paddingBottom: 20 }}>
          Progresso salvo automaticamente ✦ Toque em um dia para marcar como concluído
        </div>
      </div>
    </div>
  );
}
