import { useState, useEffect, useMemo, useCallback } from "react";
import "./App.css";
import WEEKLY_CHALLENGES from './challenges.json';
import LoginPage from './LoginPage';

const STACK_COLORS = {
  SQL: { bg: "#1e3a5f", text: "#60a5fa", icon: "🗃️" },
  PostgreSQL: { bg: "#1e3a5f", text: "#60a5fa", icon: "🐘" },
  Python: { bg: "#1a3a2a", text: "#4ade80", icon: "🐍" },
  Pandas: { bg: "#1a3a2a", text: "#4ade80", icon: "🐼" },
  NumPy: { bg: "#1a3a2a", text: "#4ade80", icon: "🔢" },
  Linux: { bg: "#2a1a3a", text: "#c084fc", icon: "🐧" },
  Bash: { bg: "#2a1a3a", text: "#c084fc", icon: "💻" },
  Git: { bg: "#3a1a1a", text: "#f87171", icon: "🔀" },
  GitHub: { bg: "#3a1a1a", text: "#f87171", icon: "🐙" },
  Airflow: { bg: "#1a2e3a", text: "#38bdf8", icon: "🌀" },
  Docker: { bg: "#1a2e3a", text: "#38bdf8", icon: "🐳" },
  dbt: { bg: "#2a2a1a", text: "#facc15", icon: "🔧" },
  BigQuery: { bg: "#1a2a3a", text: "#818cf8", icon: "📊" },
  GCP: { bg: "#1a2a3a", text: "#818cf8", icon: "☁️" },
  AWS: { bg: "#2a1a1a", text: "#fb923c", icon: "☁️" },
  S3: { bg: "#2a1a1a", text: "#fb923c", icon: "🪣" },
  PySpark: { bg: "#1a3a3a", text: "#2dd4bf", icon: "⚡" },
  Spark: { bg: "#1a3a3a", text: "#2dd4bf", icon: "⚡" },
  Kafka: { bg: "#2a1a2a", text: "#e879f9", icon: "📨" },
  psycopg2: { bg: "#1e3a5f", text: "#60a5fa", icon: "🔌" },
  requests: { bg: "#1a3a2a", text: "#4ade80", icon: "🌐" },
  ETL: { bg: "#1a1a2a", text: "#94a3b8", icon: "🔄" },
  "CI/CD": { bg: "#3a1a1a", text: "#f87171", icon: "🚀" },
  IAM: { bg: "#2a1a1a", text: "#fb923c", icon: "🔐" },
  Leetcode: { bg: "#1a1a1a", text: "#94a3b8", icon: "🧩" },
  StrataScratch: { bg: "#1a1a1a", text: "#94a3b8", icon: "📝" },
};

const PHASES = [
  {
    id: "phase1",
    title: "Fase 1 — Base Técnica",
    subtitle: "Meses 1–2",
    color: "#F59E0B",
    gradient: "linear-gradient(135deg, #F59E0B, #D97706)",
    icon: "🏗️",
    weeks: [
      {
        id: "w1",
        title: "Semana 1",
        topic: "SQL Avançado — Parte 1",
        days: [
          { label: "Seg", task: "Window Functions (ROW_NUMBER, RANK)", stacks: ["SQL", "PostgreSQL"] },
          { label: "Ter", task: "PARTITION BY e ORDER BY em Window Functions", stacks: ["SQL", "PostgreSQL"] },
          { label: "Qua", task: "CTEs (WITH statements)", stacks: ["SQL"] },
          { label: "Qui", task: "Subqueries avançadas", stacks: ["SQL"] },
          { label: "Sex", task: "Exercícios práticos no Leetcode", stacks: ["SQL", "Leetcode"] },
          { label: "Sáb", task: "Mini projeto: CTEs + Window Functions", stacks: ["SQL", "PostgreSQL"] },
          { label: "Dom", task: "Revisão + anotar dúvidas", stacks: [] },
        ],
      },
      {
        id: "w2",
        title: "Semana 2",
        topic: "SQL Avançado — Parte 2",
        days: [
          { label: "Seg", task: "Indexes e performance de queries", stacks: ["SQL", "PostgreSQL"] },
          { label: "Ter", task: "Stored Procedures e Views", stacks: ["SQL", "PostgreSQL"] },
          { label: "Qua", task: "Transações e ACID", stacks: ["SQL", "PostgreSQL"] },
          { label: "Qui", task: "Modelagem relacional e normalização", stacks: ["SQL"] },
          { label: "Sex", task: "Exercícios avançados no StrataScratch", stacks: ["SQL", "StrataScratch"] },
          { label: "Sáb", task: "Mini projeto: banco PostgreSQL local", stacks: ["PostgreSQL"] },
          { label: "Dom", task: "Revisão + subir no GitHub", stacks: ["Git", "GitHub"] },
        ],
      },
      {
        id: "w3",
        title: "Semana 3",
        topic: "Python para Pipelines — Parte 1",
        days: [
          { label: "Seg", task: "Pandas: leitura e exploração de dados", stacks: ["Python", "Pandas"] },
          { label: "Ter", task: "Pandas: filtros, groupby e agregações", stacks: ["Python", "Pandas"] },
          { label: "Qua", task: "Pandas: merge e joins de DataFrames", stacks: ["Python", "Pandas"] },
          { label: "Qui", task: "Leitura de APIs com requests", stacks: ["Python", "requests"] },
          { label: "Sex", task: "Coletar dados de APIs + salvar CSV/JSON", stacks: ["Python", "requests"] },
          { label: "Sáb", task: "Mini projeto: API pública → CSV local", stacks: ["Python", "Pandas"] },
          { label: "Dom", task: "Revisão + publicar no GitHub", stacks: ["Git", "GitHub"] },
        ],
      },
      {
        id: "w4",
        title: "Semana 4",
        topic: "Python para Pipelines — Parte 2",
        days: [
          { label: "Seg", task: "Funções, módulos e organização de código", stacks: ["Python"] },
          { label: "Ter", task: "Tratamento de erros e logging", stacks: ["Python"] },
          { label: "Qua", task: "Conexão Python + PostgreSQL (psycopg2)", stacks: ["Python", "psycopg2", "PostgreSQL"] },
          { label: "Qui", task: "Inserir e consultar dados via Python", stacks: ["Python", "psycopg2"] },
          { label: "Sex", task: "Automatizar pipeline ETL simples", stacks: ["Python", "ETL"] },
          { label: "Sáb", task: "Mini projeto: ETL (API → Python → PostgreSQL)", stacks: ["Python", "ETL", "PostgreSQL"] },
          { label: "Dom", task: "Documentar projeto no GitHub", stacks: ["GitHub"] },
        ],
      },
      {
        id: "w5",
        title: "Semana 5",
        topic: "Linux + Terminal",
        days: [
          { label: "Seg", task: "Navegação no terminal (ls, cd, mkdir, rm)", stacks: ["Linux", "Bash"] },
          { label: "Ter", task: "Permissões de arquivos e usuários", stacks: ["Linux"] },
          { label: "Qua", task: "Pipes, redirecionamentos e grep", stacks: ["Linux", "Bash"] },
          { label: "Qui", task: "Scripts bash básicos", stacks: ["Bash"] },
          { label: "Sex", task: "Cron jobs para agendamento de tarefas", stacks: ["Linux", "Bash"] },
          { label: "Sáb", task: "Mini projeto: script bash que roda pipeline Python", stacks: ["Bash", "Python"] },
          { label: "Dom", task: "Revisão geral", stacks: [] },
        ],
      },
      {
        id: "w6",
        title: "Semana 6",
        topic: "Git + GitHub",
        days: [
          { label: "Seg", task: "Git init, add, commit, status", stacks: ["Git"] },
          { label: "Ter", task: "Branches, merge e resolução de conflitos", stacks: ["Git"] },
          { label: "Qua", task: "GitHub: push, pull, pull requests", stacks: ["Git", "GitHub"] },
          { label: "Qui", task: ".gitignore e README profissional", stacks: ["GitHub"] },
          { label: "Sex", task: "GitHub Actions (intro a CI/CD)", stacks: ["GitHub", "CI/CD"] },
          { label: "Sáb", task: "Organizar todos os projetos com README", stacks: ["GitHub"] },
          { label: "Dom", task: "Perfil GitHub atualizado", stacks: ["GitHub"] },
        ],
      },
      {
        id: "w7",
        title: "Semana 7",
        topic: "PostgreSQL Avançado — Parte 1",
        days: [
          { label: "Seg", task: "Instalar e configurar PostgreSQL local", stacks: ["PostgreSQL"] },
          { label: "Ter", task: "Modelagem de Data Warehouse (Star Schema)", stacks: ["SQL", "PostgreSQL"] },
          { label: "Qua", task: "Criar tabelas fato e dimensão", stacks: ["SQL", "PostgreSQL"] },
          { label: "Qui", task: "Carga de dados em lote (COPY, INSERT bulk)", stacks: ["PostgreSQL", "ETL"] },
          { label: "Sex", task: "Otimização de queries e EXPLAIN ANALYZE", stacks: ["SQL", "PostgreSQL"] },
          { label: "Sáb", task: "Mini projeto: modelar DW com dataset Olist", stacks: ["PostgreSQL", "SQL"] },
          { label: "Dom", task: "Revisão + subir modelo no GitHub", stacks: ["GitHub"] },
        ],
      },
      {
        id: "w8",
        title: "Semana 8",
        topic: "PostgreSQL Avançado — Parte 2",
        days: [
          { label: "Seg", task: "Revisão e consolidação do PostgreSQL", stacks: ["PostgreSQL"] },
          { label: "Ter", task: "Praticar modelagem de dados complexa", stacks: ["SQL", "PostgreSQL"] },
          { label: "Qua", task: "Otimização avançada de queries", stacks: ["SQL", "PostgreSQL"] },
          { label: "Qui", task: "Triggers e funções no PostgreSQL", stacks: ["PostgreSQL"] },
          { label: "Sex", task: "Exercícios de modelagem no StrataScratch", stacks: ["SQL", "StrataScratch"] },
          { label: "Sáb", task: "Finalizar e documentar projeto da Fase 1", stacks: ["PostgreSQL", "GitHub"] },
          { label: "Dom", task: "Revisão geral da Fase 1", stacks: [] },
        ],
      },
    ],
  },
  {
    id: "phase2",
    title: "Fase 2 — Ferramentas de Engenharia",
    subtitle: "Meses 3–4",
    color: "#EF4444",
    gradient: "linear-gradient(135deg, #EF4444, #DC2626)",
    icon: "⚙️",
    weeks: [
      {
        id: "w9",
        title: "Semana 9",
        topic: "Apache Airflow — Parte 1",
        days: [
          { label: "Seg", task: "O que é orquestração? Conceitos do Airflow", stacks: ["Airflow"] },
          { label: "Ter", task: "Instalar Airflow com Docker", stacks: ["Airflow", "Docker"] },
          { label: "Qua", task: "Criar primeira DAG simples", stacks: ["Airflow", "Python"] },
          { label: "Qui", task: "BashOperator e PythonOperator", stacks: ["Airflow", "Python", "Bash"] },
          { label: "Sex", task: "Agendamento de DAGs e dependências", stacks: ["Airflow"] },
          { label: "Sáb", task: "Mini projeto: DAG executando pipeline ETL", stacks: ["Airflow", "ETL", "Python"] },
          { label: "Dom", task: "Revisão + subir DAG no GitHub", stacks: ["GitHub"] },
        ],
      },
      {
        id: "w10",
        title: "Semana 10",
        topic: "Apache Airflow — Parte 2",
        days: [
          { label: "Seg", task: "XComs: comunicação entre tasks", stacks: ["Airflow"] },
          { label: "Ter", task: "Connections e variáveis no Airflow", stacks: ["Airflow"] },
          { label: "Qua", task: "Sensores e operadores externos", stacks: ["Airflow"] },
          { label: "Qui", task: "Monitoramento e alertas", stacks: ["Airflow"] },
          { label: "Sex", task: "Boas práticas de DAGs em produção", stacks: ["Airflow"] },
          { label: "Sáb", task: "Mini projeto: DAG completo com logs e alertas", stacks: ["Airflow", "Python"] },
          { label: "Dom", task: "Revisão", stacks: [] },
        ],
      },
      {
        id: "w11",
        title: "Semana 11",
        topic: "Apache Airflow — Parte 3",
        days: [
          { label: "Seg", task: "TaskGroups e DAGs dinâmicas", stacks: ["Airflow"] },
          { label: "Ter", task: "Backfill e reprocessamento de dados", stacks: ["Airflow"] },
          { label: "Qua", task: "Integrar Airflow com PostgreSQL", stacks: ["Airflow", "PostgreSQL"] },
          { label: "Qui", task: "Testes de DAGs", stacks: ["Airflow", "Python"] },
          { label: "Sex", task: "Exercícios e casos reais de Airflow", stacks: ["Airflow"] },
          { label: "Sáb", task: "Projeto: pipeline Airflow completo", stacks: ["Airflow", "ETL", "Python"] },
          { label: "Dom", task: "Documentar + subir no GitHub", stacks: ["GitHub"] },
        ],
      },
      {
        id: "w12",
        title: "Semana 12",
        topic: "Docker — Parte 1",
        days: [
          { label: "Seg", task: "O que é Docker? Containers vs VMs", stacks: ["Docker"] },
          { label: "Ter", task: "Instalar Docker + primeiros comandos", stacks: ["Docker", "Linux"] },
          { label: "Qua", task: "Criar Dockerfile para projeto Python", stacks: ["Docker", "Python"] },
          { label: "Qui", task: "Docker Compose para múltiplos serviços", stacks: ["Docker"] },
          { label: "Sex", task: "Dockerizar pipeline ETL Python + PostgreSQL", stacks: ["Docker", "Python", "PostgreSQL"] },
          { label: "Sáb", task: "Mini projeto: pipeline ETL em container Docker", stacks: ["Docker", "ETL"] },
          { label: "Dom", task: "Revisão + subir no GitHub", stacks: ["GitHub"] },
        ],
      },
      {
        id: "w13",
        title: "Semana 13",
        topic: "Docker — Parte 2",
        days: [
          { label: "Seg", task: "Volumes e redes no Docker", stacks: ["Docker"] },
          { label: "Ter", task: "Docker Registry e imagens customizadas", stacks: ["Docker"] },
          { label: "Qua", task: "Docker Compose avançado", stacks: ["Docker"] },
          { label: "Qui", task: "Orquestrar Airflow + PostgreSQL com Docker Compose", stacks: ["Docker", "Airflow", "PostgreSQL"] },
          { label: "Sex", task: "Boas práticas de Docker em produção", stacks: ["Docker"] },
          { label: "Sáb", task: "Projeto: stack completa com Docker Compose", stacks: ["Docker", "Airflow"] },
          { label: "Dom", task: "Revisão", stacks: [] },
        ],
      },
      {
        id: "w14",
        title: "Semana 14",
        topic: "dbt — Parte 1",
        days: [
          { label: "Seg", task: "O que é dbt? ELT vs ETL", stacks: ["dbt", "ETL"] },
          { label: "Ter", task: "Instalar dbt + conectar ao PostgreSQL", stacks: ["dbt", "PostgreSQL"] },
          { label: "Qua", task: "Criar primeiros models no dbt", stacks: ["dbt", "SQL"] },
          { label: "Qui", task: "Tests e documentação no dbt", stacks: ["dbt"] },
          { label: "Sex", task: "dbt com Jinja e macros", stacks: ["dbt", "Python"] },
          { label: "Sáb", task: "Mini projeto: transformar dados Olist com dbt", stacks: ["dbt", "SQL"] },
          { label: "Dom", task: "Subir projeto dbt no GitHub", stacks: ["GitHub"] },
        ],
      },
      {
        id: "w15",
        title: "Semana 15",
        topic: "dbt — Parte 2",
        days: [
          { label: "Seg", task: "Sources e freshness no dbt", stacks: ["dbt"] },
          { label: "Ter", task: "Seeds e snapshots no dbt", stacks: ["dbt"] },
          { label: "Qua", task: "dbt Cloud: deploy e agendamento", stacks: ["dbt", "GCP"] },
          { label: "Qui", task: "Integrar dbt com Airflow", stacks: ["dbt", "Airflow"] },
          { label: "Sex", task: "Boas práticas de modelagem com dbt", stacks: ["dbt", "SQL"] },
          { label: "Sáb", task: "Projeto: pipeline completo dbt + Airflow", stacks: ["dbt", "Airflow", "ETL"] },
          { label: "Dom", task: "Revisão geral", stacks: [] },
        ],
      },
      {
        id: "w16",
        title: "Semana 16",
        topic: "BigQuery na Prática",
        days: [
          { label: "Seg", task: "Criar conta GCP + ativar BigQuery Sandbox", stacks: ["GCP", "BigQuery"] },
          { label: "Ter", task: "Carregar dados no BigQuery", stacks: ["BigQuery", "ETL"] },
          { label: "Qua", task: "Queries SQL no BigQuery", stacks: ["BigQuery", "SQL"] },
          { label: "Qui", task: "Conectar dbt ao BigQuery", stacks: ["dbt", "BigQuery"] },
          { label: "Sex", task: "Carregar dados via Python no BigQuery", stacks: ["Python", "BigQuery", "GCP"] },
          { label: "Sáb", task: "Mini projeto: ETL → BigQuery → dbt", stacks: ["BigQuery", "dbt", "ETL"] },
          { label: "Dom", task: "Revisão da Fase 2", stacks: [] },
        ],
      },
    ],
  },
  {
    id: "phase3",
    title: "Fase 3 — Cloud + Spark",
    subtitle: "Meses 5–6",
    color: "#3B82F6",
    gradient: "linear-gradient(135deg, #3B82F6, #2563EB)",
    icon: "🚀",
    weeks: [
      {
        id: "w17",
        title: "Semana 17",
        topic: "AWS / GCP — Parte 1",
        days: [
          { label: "Seg", task: "Conceitos de Cloud (regiões, serviços, IAM)", stacks: ["AWS", "GCP", "IAM"] },
          { label: "Ter", task: "S3 / GCS: armazenamento de dados na nuvem", stacks: ["AWS", "S3", "GCP"] },
          { label: "Qua", task: "Lambda / Cloud Functions para automação", stacks: ["AWS", "GCP"] },
          { label: "Qui", task: "RDS / Cloud SQL: banco de dados gerenciado", stacks: ["AWS", "PostgreSQL"] },
          { label: "Sex", task: "IAM: permissões e segurança na nuvem", stacks: ["AWS", "IAM", "GCP"] },
          { label: "Sáb", task: "Mini projeto: pipeline que salva dados no S3/GCS", stacks: ["Python", "S3", "GCP", "ETL"] },
          { label: "Dom", task: "Revisão", stacks: [] },
        ],
      },
      {
        id: "w18",
        title: "Semana 18",
        topic: "AWS / GCP — Parte 2",
        days: [
          { label: "Seg", task: "Glue / Dataflow: serviços de ETL na nuvem", stacks: ["AWS", "GCP", "ETL"] },
          { label: "Ter", task: "Step Functions / Cloud Workflows", stacks: ["AWS", "GCP"] },
          { label: "Qua", task: "Monitoramento com CloudWatch / Cloud Monitoring", stacks: ["AWS", "GCP"] },
          { label: "Qui", task: "Custo e otimização de recursos Cloud", stacks: ["AWS", "GCP"] },
          { label: "Sex", task: "Exercícios práticos na nuvem", stacks: ["AWS", "GCP"] },
          { label: "Sáb", task: "Projeto: pipeline ETL completo na nuvem", stacks: ["AWS", "GCP", "ETL", "Python"] },
          { label: "Dom", task: "Revisão", stacks: [] },
        ],
      },
      {
        id: "w19",
        title: "Semana 19",
        topic: "PySpark — Parte 1",
        days: [
          { label: "Seg", task: "O que é Spark? Por que usar em dados?", stacks: ["Spark", "PySpark"] },
          { label: "Ter", task: "Instalar PySpark + primeiro script", stacks: ["PySpark", "Python"] },
          { label: "Qua", task: "RDDs e DataFrames no Spark", stacks: ["PySpark"] },
          { label: "Qui", task: "Transformações e ações no Spark", stacks: ["PySpark", "Python"] },
          { label: "Sex", task: "Spark SQL para consultas em grandes volumes", stacks: ["PySpark", "SQL"] },
          { label: "Sáb", task: "Mini projeto: processar NYC Taxi com PySpark", stacks: ["PySpark", "Python"] },
          { label: "Dom", task: "Revisão + subir no GitHub", stacks: ["GitHub"] },
        ],
      },
      {
        id: "w20",
        title: "Semana 20",
        topic: "PySpark — Parte 2",
        days: [
          { label: "Seg", task: "Particionamento e otimização no Spark", stacks: ["PySpark"] },
          { label: "Ter", task: "Spark Streaming (introdução)", stacks: ["PySpark", "Kafka"] },
          { label: "Qua", task: "Integrar PySpark com Cloud Storage", stacks: ["PySpark", "S3", "GCP"] },
          { label: "Qui", task: "Delta Lake: conceitos básicos", stacks: ["PySpark", "Spark"] },
          { label: "Sex", task: "Boas práticas de performance no Spark", stacks: ["PySpark"] },
          { label: "Sáb", task: "Projeto: pipeline PySpark + Cloud Storage", stacks: ["PySpark", "S3", "ETL"] },
          { label: "Dom", task: "Revisão", stacks: [] },
        ],
      },
      {
        id: "w21",
        title: "Semana 21",
        topic: "Kafka — Streaming",
        days: [
          { label: "Seg", task: "O que é streaming de dados? Kafka vs batch", stacks: ["Kafka"] },
          { label: "Ter", task: "Instalar Kafka com Docker", stacks: ["Kafka", "Docker"] },
          { label: "Qua", task: "Producers e Consumers no Kafka", stacks: ["Kafka"] },
          { label: "Qui", task: "Kafka + Python (kafka-python)", stacks: ["Kafka", "Python"] },
          { label: "Sex", task: "Pipeline simples com Kafka + PostgreSQL", stacks: ["Kafka", "PostgreSQL", "Python"] },
          { label: "Sáb", task: "Mini projeto: simulador de eventos em tempo real", stacks: ["Kafka", "Python"] },
          { label: "Dom", task: "Revisão", stacks: [] },
        ],
      },
      {
        id: "w22",
        title: "Semana 22",
        topic: "Projeto Final — Construção",
        days: [
          { label: "Seg", task: "Definir arquitetura do projeto final", stacks: ["ETL", "Docker"] },
          { label: "Ter", task: "Configurar ambiente (Docker + Cloud)", stacks: ["Docker", "GCP", "AWS"] },
          { label: "Qua", task: "Ingestão de dados (NYC Taxi Dataset)", stacks: ["Python", "ETL", "S3"] },
          { label: "Qui", task: "Transformações com dbt", stacks: ["dbt", "BigQuery", "SQL"] },
          { label: "Sex", task: "Orquestração com Airflow", stacks: ["Airflow", "Docker"] },
          { label: "Sáb", task: "Integrar todos os componentes", stacks: ["Airflow", "dbt", "BigQuery"] },
          { label: "Dom", task: "Testes e ajustes", stacks: ["Python", "SQL"] },
        ],
      },
      {
        id: "w23",
        title: "Semana 23",
        topic: "Projeto Final — Documentação",
        days: [
          { label: "Seg", task: "Escrever README completo do projeto", stacks: ["GitHub"] },
          { label: "Ter", task: "Criar diagrama de arquitetura", stacks: ["GitHub"] },
          { label: "Qua", task: "Publicar no GitHub com documentação", stacks: ["GitHub", "CI/CD"] },
          { label: "Qui", task: "Gravar vídeo de demonstração (opcional)", stacks: [] },
          { label: "Sex", task: "Compartilhar no LinkedIn", stacks: [] },
          { label: "Sáb", task: "Revisar e polir projeto", stacks: ["GitHub"] },
          { label: "Dom", task: "Publicar artigo no Medium sobre o projeto", stacks: [] },
        ],
      },
      {
        id: "w24",
        title: "Semana 24",
        topic: "Entrevistas + Vagas",
        days: [
          { label: "Seg", task: "Praticar SQL avançado no StrataScratch", stacks: ["SQL", "StrataScratch"] },
          { label: "Ter", task: "Praticar Python para dados no HackerRank", stacks: ["Python"] },
          { label: "Qua", task: "Simular entrevista técnica (conceitos DE)", stacks: ["Airflow", "dbt", "Spark"] },
          { label: "Qui", task: "Otimizar LinkedIn + currículo", stacks: [] },
          { label: "Sex", task: "Candidatar a 5 vagas júnior", stacks: [] },
          { label: "Sáb", task: "Networking: conectar com DEs no LinkedIn", stacks: [] },
          { label: "Dom", task: "Você chegou ao fim do roteiro!", stacks: [] },
        ],
      },
    ],
  },
];

const STORAGE_KEY = "de_roadmap_progress_v3";
const NOTES_KEY = "de_roadmap_notes_v1";
const CHALLENGES_KEY = "de_roadmap_challenges_v1";
const SESSION_KEY = "de_roadmap_session";

function StackBadge({ name }) {
  const style = STACK_COLORS[name] || { bg: "#1a1a2a", text: "#94a3b8", icon: "📦" };
  return (
    <span
      className="stack-badge"
      style={{
        background: style.bg,
        color: style.text,
        border: `1px solid ${style.text}33`,
      }}
    >
      {name}
    </span>
  );
}

function ProgressRing({ pct, size = 48, stroke = 4, color = "#3B82F6" }) {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (pct / 100) * circumference;
  return (
    <svg width={size} height={size} className="progress-ring">
      <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#1E293B" strokeWidth={stroke} />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke={color}
        strokeWidth={stroke}
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        strokeLinecap="round"
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
        style={{ transition: "stroke-dashoffset 0.6s ease" }}
      />
      <text x="50%" y="50%" textAnchor="middle" dy="0.35em" fill={color} fontSize={size * 0.24} fontWeight="800">
        {pct}%
      </text>
    </svg>
  );
}

function StatsPanel({ progress }) {
  const stackCount = useMemo(() => {
    const counts = {};
    PHASES.forEach((p) =>
      p.weeks.forEach((w) =>
        w.days.forEach((d, i) => {
          if (progress[`${w.id}_${i}`]) {
            d.stacks.forEach((s) => {
              counts[s] = (counts[s] || 0) + 1;
            });
          }
        })
      )
    );
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8);
  }, [progress]);

  const maxCount = stackCount[0]?.[1] || 1;

  if (stackCount.length === 0) {
    return (
      <div className="stats-empty">
        <p>Complete tarefas para ver suas estatísticas de tecnologias aqui</p>
      </div>
    );
  }

  return (
    <div className="stats-grid">
      {stackCount.map(([name, count]) => {
        const style = STACK_COLORS[name] || { bg: "#1a1a2a", text: "#94a3b8" };
        return (
          <div key={name} className="stat-bar-item">
            <div className="stat-bar-header">
              <span style={{ color: style.text, fontWeight: 700, fontSize: 12 }}>{name}</span>
              <span style={{ color: "#64748B", fontSize: 11 }}>{count} dias</span>
            </div>
            <div className="stat-bar-bg">
              <div
                className="stat-bar-fill"
                style={{
                  width: `${(count / maxCount) * 100}%`,
                  background: style.text,
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

function NextTaskBanner({ progress }) {
  for (const phase of PHASES) {
    for (const week of phase.weeks) {
      for (let i = 0; i < week.days.length; i++) {
        if (!progress[`${week.id}_${i}`]) {
          return (
            <div className="next-task-banner" style={{ borderColor: `${phase.color}44` }}>
              <div className="next-task-label">
                <span className="next-task-dot" style={{ background: phase.color }} />
                Próxima tarefa
              </div>
              <div className="next-task-info">
                <span className="next-task-week">{week.title} — {week.topic}</span>
                <span className="next-task-name">{week.days[i].task}</span>
              </div>
              {week.days[i].stacks.length > 0 && (
                <div className="next-task-stacks">
                  {week.days[i].stacks.map((s) => (
                    <StackBadge key={s} name={s} />
                  ))}
                </div>
              )}
            </div>
          );
        }
      }
    }
  }
  return (
    <div className="next-task-banner completed-banner">
      <div className="completed-text">Parabéns! Você completou todo o roadmap!</div>
    </div>
  );
}

function WeeklyChallenge({ weekId, phaseColor, challenges, onSaveChallenge }) {
  const challenge = WEEKLY_CHALLENGES[weekId];
  const [showAnswer, setShowAnswer] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [response, setResponse] = useState(challenges[weekId] || "");
  const [editing, setEditing] = useState(!challenges[weekId]);
  const [localSaved, setLocalSaved] = useState(false);

  if (!challenge) return null;

  const handleSave = () => {
    onSaveChallenge(weekId, response);
    setEditing(false);
    setLocalSaved(true);
    setTimeout(() => setLocalSaved(false), 1500);
  };

  const hasResponse = !!challenges[weekId]?.trim();

  return (
    <div className="challenge-section fade-in">
      <div className="challenge-header" style={{ "--phase-color": phaseColor }}>
        <div className="challenge-header-left">
          <span className="challenge-icon">&#x1F3AF;</span>
          <div>
            <span className="challenge-label">DESAFIO DA SEMANA</span>
            <span className="challenge-title">{challenge.title}</span>
          </div>
        </div>
        {hasResponse && (
          <span className="challenge-done-badge">Respondido</span>
        )}
      </div>

      <div className="challenge-body">
        {/* Enunciado */}
        <div className="challenge-description">
          <h4 className="challenge-subtitle">Enunciado</h4>
          <pre className="challenge-text">{challenge.description}</pre>
          {challenge.stacks.length > 0 && (
            <div className="challenge-stacks">
              {challenge.stacks.map((s) => (
                <StackBadge key={s} name={s} />
              ))}
            </div>
          )}
        </div>

        {/* Dica */}
        <div className="challenge-hint-section">
          <button
            className="challenge-toggle-btn hint-btn"
            onClick={() => setShowHint(!showHint)}
          >
            <span>{showHint ? "&#x25BC;" : "&#x25B6;"}</span>
            {showHint ? "Esconder dica" : "Mostrar dica"}
          </button>
          {showHint && (
            <div className="challenge-hint fade-in">
              <p>{challenge.hint}</p>
            </div>
          )}
        </div>

        {/* Area de Resposta */}
        <div className="challenge-response-section">
          <div className="challenge-response-header">
            <h4 className="challenge-subtitle">Sua Resposta</h4>
            <div className="challenge-response-actions">
              {localSaved && <span className="challenge-saved fade-in">Salvo!</span>}
              {!editing && hasResponse && (
                <button
                  className="challenge-edit-btn"
                  onClick={() => setEditing(true)}
                >
                  Editar
                </button>
              )}
            </div>
          </div>

          {editing ? (
            <>
              <textarea
                className="challenge-textarea"
                value={response}
                onChange={(e) => setResponse(e.target.value)}
                placeholder="Escreva sua solução aqui... (código, explicação, ou ambos)"
                rows={10}
              />
              <div className="challenge-btn-row">
                {hasResponse && (
                  <button
                    className="challenge-action-btn cancel"
                    onClick={() => { setEditing(false); setResponse(challenges[weekId] || ""); }}
                  >
                    Cancelar
                  </button>
                )}
                <button
                  className="challenge-action-btn save"
                  onClick={handleSave}
                  disabled={!response.trim()}
                  style={{ background: phaseColor }}
                >
                  Salvar resposta
                </button>
              </div>
            </>
          ) : hasResponse ? (
            <pre className="challenge-saved-response">{challenges[weekId]}</pre>
          ) : (
            <div
              className="challenge-empty-response"
              onClick={() => setEditing(true)}
            >
              Clique para começar a escrever sua resposta...
            </div>
          )}
        </div>

        {/* Gabarito */}
        <div className="challenge-answer-section">
          <button
            className="challenge-toggle-btn answer-btn"
            onClick={() => setShowAnswer(!showAnswer)}
          >
            <span>{showAnswer ? "&#x25BC;" : "&#x25B6;"}</span>
            {showAnswer ? "Esconder gabarito" : "Ver gabarito"}
          </button>
          {showAnswer && (
            <div className="challenge-answer fade-in">
              <div className="challenge-answer-warning">
                Tente resolver antes de ver o gabarito!
              </div>
              <pre className="challenge-answer-code">{challenge.answer}</pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function StreakCounter({ progress }) {
  const completedDates = useMemo(() => {
    const dates = new Set();
    let dayIndex = 0;
    PHASES.forEach((p) =>
      p.weeks.forEach((w) =>
        w.days.forEach((_, i) => {
          if (progress[`${w.id}_${i}`]) {
            dates.add(dayIndex);
          }
          dayIndex++;
        })
      )
    );
    return dates;
  }, [progress]);

  const totalDone = completedDates.size;
  const totalDays = PHASES.reduce((acc, p) => acc + p.weeks.reduce((a, w) => a + w.days.length, 0), 0);
  const daysLeft = totalDays - totalDone;
  const weeksLeft = Math.ceil(daysLeft / 7);

  return (
    <div className="streak-container">
      <div className="streak-item">
        <div className="streak-number" style={{ color: "#3B82F6" }}>{totalDone}</div>
        <div className="streak-label">Concluídos</div>
      </div>
      <div className="streak-divider" />
      <div className="streak-item">
        <div className="streak-number" style={{ color: "#F59E0B" }}>{daysLeft}</div>
        <div className="streak-label">Restantes</div>
      </div>
      <div className="streak-divider" />
      <div className="streak-item">
        <div className="streak-number" style={{ color: "#10B981" }}>~{weeksLeft}</div>
        <div className="streak-label">Semanas</div>
      </div>
    </div>
  );
}

export default function App() {
  const [user, setUser] = useState(null);
  const [progress, setProgress] = useState({});
  const [notes, setNotes] = useState({});
  const [challenges, setChallenges] = useState({});
  const [activePhase, setActivePhase] = useState("phase1");
  const [activeWeek, setActiveWeek] = useState("w1");
  const [loading, setLoading] = useState(true);
  const [saved, setSaved] = useState(false);
  const [showStats, setShowStats] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [noteText, setNoteText] = useState("");
  const [showConfirmReset, setShowConfirmReset] = useState(false);
  const [search, setSearch] = useState("");

  useEffect(() => {
    try {
      const session = localStorage.getItem(SESSION_KEY);
      if (session) setUser(JSON.parse(session));
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setProgress(JSON.parse(saved));
      const savedNotes = localStorage.getItem(NOTES_KEY);
      if (savedNotes) setNotes(JSON.parse(savedNotes));
      const savedChallenges = localStorage.getItem(CHALLENGES_KEY);
      if (savedChallenges) setChallenges(JSON.parse(savedChallenges));
    } catch {}
    setLoading(false);
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem(SESSION_KEY, JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem(SESSION_KEY);
  };

  const saveProgress = useCallback(
    (newProgress) => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newProgress));
      setSaved(true);
      setTimeout(() => setSaved(false), 1500);
    },
    []
  );

  const saveNotes = useCallback((newNotes) => {
    localStorage.setItem(NOTES_KEY, JSON.stringify(newNotes));
  }, []);

  const saveChallenge = useCallback((weekId, text) => {
    const updated = { ...challenges, [weekId]: text };
    if (!text.trim()) delete updated[weekId];
    setChallenges(updated);
    localStorage.setItem(CHALLENGES_KEY, JSON.stringify(updated));
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  }, [challenges]);

  const toggleDay = (weekId, dayIdx) => {
    const key = `${weekId}_${dayIdx}`;
    const newProgress = { ...progress, [key]: !progress[key] };
    setProgress(newProgress);
    saveProgress(newProgress);
  };

  const handleNoteSave = (weekId, dayIdx) => {
    const key = `${weekId}_${dayIdx}`;
    const newNotes = { ...notes, [key]: noteText };
    if (!noteText.trim()) delete newNotes[key];
    setNotes(newNotes);
    saveNotes(newNotes);
    setEditingNote(null);
    setNoteText("");
  };

  const resetProgress = () => {
    setProgress({});
    setNotes({});
    setChallenges({});
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(NOTES_KEY);
    localStorage.removeItem(CHALLENGES_KEY);
    setShowConfirmReset(false);
  };

  const exportProgress = () => {
    const data = JSON.stringify({ progress, notes, challenges, exportedAt: new Date().toISOString() }, null, 2);
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `roadmap-backup-${new Date().toISOString().split("T")[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const importProgress = () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".json";
    input.onchange = (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        try {
          const data = JSON.parse(ev.target.result);
          if (data.progress) {
            setProgress(data.progress);
            saveProgress(data.progress);
          }
          if (data.notes) {
            setNotes(data.notes);
            saveNotes(data.notes);
          }
          if (data.challenges) {
            setChallenges(data.challenges);
            localStorage.setItem(CHALLENGES_KEY, JSON.stringify(data.challenges));
          }
        } catch {}
      };
      reader.readAsText(file);
    };
    input.click();
  };

  const getWeekCompletion = (week) => {
    const done = week.days.filter((_, i) => progress[`${week.id}_${i}`]).length;
    return { done, total: week.days.length, pct: Math.round((done / week.days.length) * 100) };
  };

  const getPhaseCompletion = (phase) => {
    const allDays = phase.weeks.flatMap((w) => w.days.map((_, di) => `${w.id}_${di}`));
    const done = allDays.filter((k) => progress[k]).length;
    return { done, total: allDays.length, pct: Math.round((done / allDays.length) * 100) };
  };

  const getTotalCompletion = () => {
    const allDays = PHASES.flatMap((p) => p.weeks.flatMap((w) => w.days.map((_, di) => `${w.id}_${di}`)));
    const done = allDays.filter((k) => progress[k]).length;
    return { done, total: allDays.length, pct: Math.round((done / allDays.length) * 100) };
  };

  const filteredWeek = useMemo(() => {
    const currentPhase = PHASES.find((p) => p.id === activePhase);
    const week = currentPhase?.weeks.find((w) => w.id === activeWeek);
    if (!week || !search.trim()) return week;
    const q = search.toLowerCase();
    const filteredDays = week.days.filter(
      (d) =>
        d.task.toLowerCase().includes(q) ||
        d.stacks.some((s) => s.toLowerCase().includes(q))
    );
    return { ...week, days: filteredDays, _filtered: true };
  }, [activePhase, activeWeek, search]);

  const currentPhase = PHASES.find((p) => p.id === activePhase);
  const total = getTotalCompletion();

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loading-spinner" />
        <p>Carregando seu progresso...</p>
      </div>
    );
  }

  if (!user) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-inner">
          <div className="header-top">
            <div>
              <p className="header-label">ROTEIRO DE ESTUDOS</p>
              <h1 className="header-title">Engenheiro de Dados</h1>
              <p className="header-user">Olá, {user.name}!</p>
            </div>
            <div className="header-actions">
              {saved && <div className="saved-badge fade-in">Salvo</div>}
              <button className="icon-btn" onClick={() => setShowStats(!showStats)} title="Estatísticas">
                {showStats ? "✕" : "📊"}
              </button>
              <button className="icon-btn" onClick={exportProgress} title="Exportar backup">
                📥
              </button>
              <button className="icon-btn" onClick={importProgress} title="Importar backup">
                📤
              </button>
              <button className="icon-btn" onClick={handleLogout} title="Sair">
                🚪
              </button>
            </div>
          </div>

          {/* Overall progress */}
          <div className="overall-progress">
            <div className="overall-progress-header">
              <span className="overall-progress-label">Progresso geral</span>
              <span className="overall-progress-value">
                {total.done}/{total.total} dias ({total.pct}%)
              </span>
            </div>
            <div className="progress-bar-track">
              <div
                className="progress-bar-fill"
                style={{ width: `${total.pct}%` }}
              />
            </div>
          </div>

          <StreakCounter progress={progress} />
        </div>
      </header>

      <main className="main">
        {/* Stats panel */}
        {showStats && (
          <section className="panel fade-in">
            <div className="panel-header">
              <h3 className="panel-title">Tecnologias Estudadas</h3>
            </div>
            <StatsPanel progress={progress} />
          </section>
        )}

        {/* Next task */}
        <NextTaskBanner progress={progress} />

        {/* Search */}
        <div className="search-bar">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Buscar tarefas ou tecnologias..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search-input"
          />
          {search && (
            <button className="search-clear" onClick={() => setSearch("")}>
              ✕
            </button>
          )}
        </div>

        {/* Phase tabs */}
        <div className="phase-tabs">
          {PHASES.map((phase) => {
            const pc = getPhaseCompletion(phase);
            const isActive = activePhase === phase.id;
            return (
              <button
                key={phase.id}
                className={`phase-tab ${isActive ? "active" : ""}`}
                onClick={() => {
                  setActivePhase(phase.id);
                  setActiveWeek(phase.weeks[0].id);
                }}
                style={{
                  "--phase-color": phase.color,
                  background: isActive ? phase.gradient : undefined,
                }}
              >
                <span className="phase-tab-icon">{phase.icon}</span>
                <span className="phase-tab-sub">{phase.subtitle}</span>
                <span className="phase-tab-name">
                  {phase.title.split("—")[1]?.trim()}
                </span>
                <span className="phase-tab-pct">{pc.pct}%</span>
              </button>
            );
          })}
        </div>

        {/* Week selector */}
        <div className="week-tabs">
          {currentPhase?.weeks.map((week) => {
            const wc = getWeekCompletion(week);
            const isActive = activeWeek === week.id;
            const isComplete = wc.pct === 100;
            return (
              <button
                key={week.id}
                className={`week-tab ${isActive ? "active" : ""} ${isComplete ? "complete" : ""}`}
                onClick={() => setActiveWeek(week.id)}
                style={{ "--phase-color": currentPhase.color }}
              >
                <span className="week-tab-name">{week.title.replace("Semana ", "S")}</span>
                <span className="week-tab-progress">
                  {isComplete ? "✓" : `${wc.done}/${wc.total}`}
                </span>
              </button>
            );
          })}
        </div>

        {/* Week content */}
        {filteredWeek && (() => {
          const wc = getWeekCompletion(
            currentPhase?.weeks.find((w) => w.id === activeWeek)
          );
          return (
            <section className="week-card fade-in">
              <div className="week-card-header" style={{ background: currentPhase.gradient }}>
                <div className="week-card-info">
                  <span className="week-card-label">{filteredWeek.title}</span>
                  <span className="week-card-topic">{filteredWeek.topic}</span>
                </div>
                <ProgressRing pct={wc.pct} color="#fff" size={56} stroke={4} />
              </div>

              <div className="week-card-body">
                {filteredWeek.days.length === 0 && search && (
                  <div className="no-results">Nenhuma tarefa encontrada para "{search}"</div>
                )}
                {filteredWeek.days.map((day, idx) => {
                  const realIdx = filteredWeek._filtered
                    ? currentPhase.weeks
                        .find((w) => w.id === activeWeek)
                        ?.days.indexOf(day)
                    : idx;
                  const key = `${filteredWeek.id}_${realIdx}`;
                  const done = !!progress[key];
                  const hasNote = !!notes[key];
                  const isEditing = editingNote === key;

                  return (
                    <div
                      key={realIdx}
                      className={`day-row ${done ? "done" : ""}`}
                      style={{ "--phase-color": currentPhase.color, animationDelay: `${idx * 0.03}s` }}
                    >
                      <div className="day-row-main" onClick={() => toggleDay(filteredWeek.id, realIdx)}>
                        <div className={`day-check ${done ? "checked" : ""}`} style={{ "--phase-color": currentPhase.color }}>
                          {done ? (
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                              <path d="M3.5 8.5L6.5 11.5L12.5 4.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          ) : (
                            <span className="day-label-short">{day.label.slice(0, 2)}</span>
                          )}
                        </div>
                        <div className="day-content">
                          <div className="day-header">
                            <span className={`day-label ${done ? "done" : ""}`}>{day.label}</span>
                            {hasNote && !isEditing && <span className="note-indicator" title="Tem anotação">📝</span>}
                          </div>
                          <div className={`day-task ${done ? "done" : ""}`}>{day.task}</div>
                          {day.stacks.length > 0 && (
                            <div className="day-stacks">
                              {day.stacks.map((s) => (
                                <StackBadge key={s} name={s} />
                              ))}
                            </div>
                          )}
                        </div>
                      </div>

                      <button
                        className="note-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (isEditing) {
                            handleNoteSave(filteredWeek.id, realIdx);
                          } else {
                            setEditingNote(key);
                            setNoteText(notes[key] || "");
                          }
                        }}
                        title="Anotações"
                      >
                        {isEditing ? "💾" : "✏️"}
                      </button>

                      {isEditing && (
                        <div className="note-editor fade-in" onClick={(e) => e.stopPropagation()}>
                          <textarea
                            className="note-textarea"
                            value={noteText}
                            onChange={(e) => setNoteText(e.target.value)}
                            placeholder="Suas anotações sobre este dia..."
                            autoFocus
                          />
                          <div className="note-actions">
                            <button className="note-action-btn cancel" onClick={() => setEditingNote(null)}>
                              Cancelar
                            </button>
                            <button
                              className="note-action-btn save"
                              onClick={() => handleNoteSave(filteredWeek.id, realIdx)}
                            >
                              Salvar
                            </button>
                          </div>
                        </div>
                      )}

                      {hasNote && !isEditing && (
                        <div className="note-preview">{notes[key]}</div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })()}

        {/* Weekly Challenge */}
        {activeWeek && WEEKLY_CHALLENGES[activeWeek] && (
          <WeeklyChallenge
            weekId={activeWeek}
            phaseColor={currentPhase?.color}
            challenges={challenges}
            onSaveChallenge={saveChallenge}
          />
        )}

        {/* Phase overview */}
        <section className="panel">
          <div className="panel-header">
            <h3 className="panel-title">Visão geral — {currentPhase?.title}</h3>
          </div>
          <div className="overview-grid">
            {currentPhase?.weeks.map((week) => {
              const wc = getWeekCompletion(week);
              const isActive = week.id === activeWeek;
              return (
                <div
                  key={week.id}
                  className={`overview-item ${isActive ? "active" : ""} ${wc.pct === 100 ? "complete" : ""}`}
                  onClick={() => setActiveWeek(week.id)}
                  style={{ "--phase-color": currentPhase.color }}
                >
                  <ProgressRing pct={wc.pct} size={40} stroke={3} color={wc.pct === 100 ? "#10B981" : currentPhase.color} />
                  <div className="overview-item-info">
                    <span className="overview-item-title">{week.title}</span>
                    <span className="overview-item-topic">{week.topic}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Footer */}
        <footer className="footer">
          <div className="footer-text">
            Progresso salvo automaticamente no navegador
          </div>
          <button className="reset-btn" onClick={() => setShowConfirmReset(true)}>
            Resetar progresso
          </button>
        </footer>

        {/* Reset confirmation modal */}
        {showConfirmReset && (
          <div className="modal-overlay" onClick={() => setShowConfirmReset(false)}>
            <div className="modal fade-in" onClick={(e) => e.stopPropagation()}>
              <h3 className="modal-title">Resetar todo o progresso?</h3>
              <p className="modal-text">
                Esta ação não pode ser desfeita. Todo seu progresso e anotações serão perdidos.
              </p>
              <div className="modal-actions">
                <button className="modal-btn cancel" onClick={() => setShowConfirmReset(false)}>
                  Cancelar
                </button>
                <button className="modal-btn danger" onClick={resetProgress}>
                  Resetar tudo
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
