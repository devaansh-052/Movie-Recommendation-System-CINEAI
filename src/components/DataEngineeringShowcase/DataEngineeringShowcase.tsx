import { useState } from 'react'
import {
  Activity,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Clock3,
  Code2,
  Database,
  Download,
  FileJson,
  GitBranch,
  HardDrive,
  Layers,
  Monitor,
  Play,
  Server,
  ShieldCheck,
  Table2,
  Workflow,
} from 'lucide-react'
import styles from './DataEngineeringShowcase.module.css'

const pipelineStages = [
  {
    step: '01',
    title: 'Extract',
    subtitle: 'TMDB-compatible source',
    icon: Download,
    color: 'green',
    input: 'TMDB source snapshot',
    output: 'bronze/movies_YYYY-MM-DD.json',
    checks: ['Capture raw payload unchanged', 'Add batch ID and ingestion timestamp'],
    snippet: `raw_movies = extract_tmdb_movies()\nwrite_json(BRONZE_FILE, raw_movies)\nlog_stage("extract", rows=len(raw_movies))`,
  },
  {
    step: '02',
    title: 'Transform',
    subtitle: 'Clean + validate',
    icon: ShieldCheck,
    color: 'purple',
    input: 'Bronze JSON records',
    output: 'silver_movies (clean rows)',
    checks: ['Remove duplicate movie IDs', 'Validate dates, ratings, budgets and revenue'],
    snippet: `clean, rejected = clean_movies(raw_movies)\nassert all(row["movie_id"] > 0 for row in clean)\nwrite_json(SILVER_FILE, clean)`,
  },
  {
    step: '03',
    title: 'Model',
    subtitle: 'Dimensional design',
    icon: Layers,
    color: 'blue',
    input: 'Validated silver rows',
    output: 'Dimensions + fact rows',
    checks: ['Generate surrogate keys', 'Keep a bridge for multi-genre movies'],
    snippet: `dimensions = build_dimensions(clean)\nfacts = build_movie_metrics_fact(clean)\nbridge = build_movie_genre_bridge(clean)`,
  },
  {
    step: '04',
    title: 'Load',
    subtitle: 'Analytics warehouse',
    icon: Database,
    color: 'amber',
    input: 'Facts and dimensions',
    output: 'SQLite analytics warehouse',
    checks: ['Upsert dimensions first', 'Load facts after foreign keys resolve'],
    snippet: `create_schema(connection)\nload_dimensions(connection, dimensions)\nload_facts(connection, facts, bridge)`,
  },
  {
    step: '05',
    title: 'Serve',
    subtitle: 'OLAP-ready marts',
    icon: BarChart3,
    color: 'coral',
    input: 'Warehouse aggregates',
    output: 'Dashboard / reporting query',
    checks: ['Refresh genre-performance mart', 'Expose only aggregated metrics'],
    snippet: `SELECT genre_name, total_revenue, avg_rating\nFROM mart_genre_performance\nORDER BY total_revenue DESC;`,
  },
] as const

const modelTables = [
  { name: 'dim_movie', type: 'Dimension', fields: 'movie_key, tmdb_id, title, runtime, budget' },
  { name: 'dim_date', type: 'Dimension', fields: 'date_key, calendar_date, year, quarter, month' },
  { name: 'dim_language', type: 'Dimension', fields: 'language_key, language_code, language_name' },
  { name: 'dim_genre', type: 'Dimension', fields: 'genre_key, genre_name' },
  { name: 'bridge_movie_genre', type: 'Bridge', fields: 'movie_key, genre_key' },
  { name: 'fact_movie_metrics', type: 'Fact', fields: 'movie_key, date_key, language_key, revenue, rating, popularity' },
  { name: 'dim_user', type: 'Dimension', fields: 'user_key, user_label, created_at' },
  { name: 'fact_user_feedback', type: 'Fact', fields: 'user_key, movie_key, date_key, action, rating' },
]

export const DataEngineeringShowcase = () => {
  const [activeStageIndex, setActiveStageIndex] = useState(0)
  const activeStage = pipelineStages[activeStageIndex]
  const ActiveIcon = activeStage.icon

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <div className={styles.eyebrow}><Workflow size={15} /> Data engineering presentation</div>
          <h1>Movie analytics, from source to <span>insight.</span></h1>
          <p>
            A presentation-only walkthrough of the ETL process and the movie analytics warehouse.
            It is deliberately separate from CineAI&apos;s live recommendation API.
          </p>
          <div className={styles.heroTags}>
            <span><CheckCircle2 size={15} /> Runnable pipeline included</span>
            <span><Clock3 size={15} /> Batch refresh: daily</span>
            <span><Server size={15} /> Warehouse: SQLite / Snowflake-ready</span>
          </div>
        </div>
        <aside className={styles.presentationNote}>
          <div className={styles.noteIcon}><Monitor size={22} /></div>
          <div>
            <strong>Presentation mode</strong>
            <p>The code can run independently to create a small local warehouse. It is not imported by the live app or backend.</p>
          </div>
        </aside>
      </section>

      <section className={styles.section} aria-labelledby="architecture-title">
        <div className={styles.sectionHeading}>
          <div>
            <span className={styles.sectionKicker}>System architecture</span>
            <h2 id="architecture-title">End-to-end data flow</h2>
          </div>
          <p>Each card is a separate, explainable responsibility in the pipeline.</p>
        </div>

        <div className={styles.architectureFlow}>
          <div className={`${styles.architectureNode} ${styles.sourceNode}`}>
            <FileJson size={24} />
            <strong>TMDB API</strong>
            <span>Raw movie metadata</span>
          </div>
          <ArrowRight className={styles.flowArrow} aria-hidden="true" />
          <div className={`${styles.architectureNode} ${styles.etlNode}`}>
            <Workflow size={24} />
            <strong>ETL Pipeline</strong>
            <span>Extract, transform, load</span>
          </div>
          <ArrowRight className={styles.flowArrow} aria-hidden="true" />
          <div className={`${styles.architectureNode} ${styles.warehouseNode}`}>
            <HardDrive size={24} />
            <strong>Star Warehouse</strong>
            <span>Facts, dimensions, marts</span>
          </div>
          <ArrowRight className={styles.flowArrow} aria-hidden="true" />
          <div className={`${styles.architectureNode} ${styles.consumerNode}`}>
            <Monitor size={24} />
            <strong>Analytics UI</strong>
            <span>OLAP queries and reports</span>
          </div>
        </div>

        <div className={styles.flowFootnotes}>
          <span><GitBranch size={14} /> Orchestration: Airflow-style DAG</span>
          <span><Activity size={14} /> Quality gates: completeness, uniqueness, valid ranges</span>
          <span><Code2 size={14} /> Storage layers: bronze → silver → warehouse</span>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="etl-title">
        <div className={styles.sectionHeading}>
          <div>
            <span className={styles.sectionKicker}>Step-by-step ETL</span>
            <h2 id="etl-title">Click a stage to explain it</h2>
          </div>
          <p>Use this sequence while presenting the implementation.</p>
        </div>

        <div className={styles.etlLayout}>
          <div className={styles.stageList} role="tablist" aria-label="ETL pipeline stages">
            {pipelineStages.map((stage, index) => {
              const Icon = stage.icon
              const isActive = index === activeStageIndex
              return (
                <button
                  type="button"
                  key={stage.title}
                  onClick={() => setActiveStageIndex(index)}
                  className={`${styles.stageButton} ${styles[stage.color]} ${isActive ? styles.stageButtonActive : ''}`}
                  role="tab"
                  aria-selected={isActive}
                >
                  <span className={styles.stageNumber}>{stage.step}</span>
                  <span className={styles.stageIcon}><Icon size={18} /></span>
                  <span className={styles.stageText}><strong>{stage.title}</strong><small>{stage.subtitle}</small></span>
                  <ArrowRight size={16} className={styles.stageArrow} />
                </button>
              )
            })}
          </div>

          <article className={styles.stageDetail} role="tabpanel">
            <div className={styles.detailTitle}>
              <span className={`${styles.detailIcon} ${styles[activeStage.color]}`}><ActiveIcon size={22} /></span>
              <div><span>Step {activeStage.step}</span><h3>{activeStage.title}: {activeStage.subtitle}</h3></div>
            </div>
            <div className={styles.ioGrid}>
              <div><span>Input</span><strong>{activeStage.input}</strong></div>
              <ArrowRight size={18} aria-hidden="true" />
              <div><span>Output</span><strong>{activeStage.output}</strong></div>
            </div>
            <div className={styles.checkList}>
              <span>What happens here</span>
              {activeStage.checks.map((check) => <p key={check}><CheckCircle2 size={15} /> {check}</p>)}
            </div>
            <pre className={styles.codeBlock}><code>{activeStage.snippet}</code></pre>
          </article>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="warehouse-title">
        <div className={styles.sectionHeading}>
          <div>
            <span className={styles.sectionKicker}>Data warehouse</span>
            <h2 id="warehouse-title">Movie analytics star schema</h2>
          </div>
          <p>Facts hold measurable events. Dimensions provide the context used to slice and filter them.</p>
        </div>

        <div className={styles.schemaShell}>
          <div className={styles.schemaLegend}>
            <span><i className={styles.legendDimension} /> Dimension — descriptive context</span>
            <span><i className={styles.legendFact} /> Fact — metrics at a fixed grain</span>
            <span><i className={styles.legendBridge} /> Bridge — preserves many-to-many genres</span>
          </div>
          <div className={styles.starSchema}>
            <div className={`${styles.schemaTable} ${styles.dimMovie}`}><span>DIMENSION</span><strong>dim_movie</strong><p>movie_key · tmdb_id · title<br />runtime · budget</p></div>
            <div className={`${styles.schemaTable} ${styles.dimDate}`}><span>DIMENSION</span><strong>dim_date</strong><p>date_key · year · quarter<br />month · calendar_date</p></div>
            <div className={`${styles.schemaTable} ${styles.dimLanguage}`}><span>DIMENSION</span><strong>dim_language</strong><p>language_key<br />language_code · name</p></div>
            <div className={`${styles.schemaTable} ${styles.dimGenre}`}><span>DIMENSION</span><strong>dim_genre</strong><p>genre_key<br />genre_name</p></div>
            <div className={`${styles.schemaTable} ${styles.bridgeGenre}`}><span>BRIDGE</span><strong>bridge_movie_genre</strong><p>movie_key · genre_key</p></div>
            <div className={`${styles.schemaTable} ${styles.factMetrics}`}><span>FACT · GRAIN: MOVIE / DAY</span><strong>fact_movie_metrics</strong><p>movie_key · date_key · language_key<br />revenue · rating · popularity · vote_count</p></div>
            <div className={`${styles.schemaTable} ${styles.dimUser}`}><span>DIMENSION</span><strong>dim_user</strong><p>user_key · user_label<br />created_at</p></div>
            <div className={`${styles.schemaTable} ${styles.factFeedback}`}><span>FACT · GRAIN: USER ACTION</span><strong>fact_user_feedback</strong><p>user_key · movie_key · date_key<br />action · rating</p></div>
          </div>
          <p className={styles.schemaNote}><Table2 size={16} /> A film may have more than one genre, so the bridge table keeps the model accurate without duplicating movie metrics.</p>
        </div>

        <div className={styles.tableGrid}>
          {modelTables.map((table) => (
            <div className={`${styles.catalogTable} ${table.type === 'Fact' ? styles.catalogFact : table.type === 'Bridge' ? styles.catalogBridge : ''}`} key={table.name}>
              <span>{table.type}</span><strong>{table.name}</strong><p>{table.fields}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section} aria-labelledby="run-title">
        <div className={styles.runCard}>
          <div className={styles.runIcon}><Play size={24} /></div>
          <div>
            <span className={styles.sectionKicker}>Runnable pipeline</span>
            <h2 id="run-title">Show the code, then run one command</h2>
            <p>The standalone pipeline generates a SQLite warehouse, writes a run-status report, and prints the final genre-performance mart. No API key, network connection, or running CineAI server is required.</p>
          </div>
          <code className={styles.command}>cd backend/data_pipeline<br />python run_pipeline.py</code>
        </div>
      </section>
    </div>
  )
}

export default DataEngineeringShowcase
