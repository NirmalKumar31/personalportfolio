"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import styles from "./hire.module.css";

const ease = [0.22, 1, 0.36, 1] as const;
const fade = {
  hidden: { opacity: 0, y: 20, scale: 0.97 },
  show:   { opacity: 1, y: 0,  scale: 1, transition: { duration: 0.48, ease } },
};

const SKILLS = [
  {
    title: "Data Engineering",
    desc: "Production pipelines on Azure and AWS. At Ideatec, used Azure Synapse and PySpark to backfill 900M+ rows into ADLS Gen2 and automate 2M+ daily loads. At Diggibyte, built an ADF pipeline to flatten nested JSON from a REST API and cut scan volume from 500 GB to 350 GB via Delta Lake partitioning. Comfortable with dbt, Airflow, and Snowflake.",
    tags: ["Azure Synapse", "PySpark", "ADF", "Databricks", "Delta Lake", "dbt", "Airflow", "Snowflake"],
  },
  {
    title: "Analytics & BI",
    desc: "SQL for everything from quality checks to attribution analysis. At Fidelity, analyzed social and marketing data across a large client base, owned end-to-end dashboards in Tableau and Power BI, and ran an A/B test across 140K users. Comfortable with the full chain from query to view.",
    tags: ["SQL", "Python", "Tableau", "Power BI", "Pandas", "DAX", "Snowflake"],
  },
  {
    title: "Machine Learning & AI",
    desc: "Applied across clustering for root-cause analysis, transit delay prediction on 150M+ MBTA records, and a computational biology pipeline comparing CNN and RNA foundation models across 94 datasets. SpliceBERT reached AUROC 0.893 and transferred to variant-effect scoring with AUROC 0.837 on noncoding variants without disease-label training.",
    tags: ["scikit-learn", "PyTorch", "XGBoost", "LangChain", "LangGraph", "LoRA", "HuggingFace"],
  },
];

export default function Hire() {
  return (
    <motion.div
      className={styles.page}
      initial="hidden"
      animate="show"
      variants={{ show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } } }}
    >
      {/* Header */}
      <motion.div variants={fade} className={styles.header}>
        <h1 className={styles.heading}>Available for Full-Time Roles</h1>
        <p className={styles.subtitle}>
          Data analyst, data engineer, or analytics engineering roles. Available immediately.
        </p>
        <div className={styles.pills}>
          <span className={styles.pill}>Actively looking for full-time roles</span>
          <span className={styles.pill}>Available immediately</span>
        </div>
      </motion.div>

      <motion.hr variants={fade} className={styles.divider} />

      {/* Intro */}
      <motion.p variants={fade} className={styles.intro}>
        I&apos;m actively looking for roles in{" "}
        <strong>data analytics, data engineering, or analytics engineering</strong>. Around 1.5 years
        building production pipelines, marketing analytics at scale, and ML systems across multiple
        companies. I can start immediately.
      </motion.p>

      {/* What can I do */}
      <motion.div variants={fade} className={styles.section}>
        <h2 className={styles.sectionTitle}>What I do</h2>
        <div className={styles.skillCards}>
          {SKILLS.map((s) => (
            <div key={s.title} className={styles.skillCard}>
              <h3 className={styles.skillCardTitle}>{s.title}</h3>
              <p className={styles.skillCardDesc}>{s.desc}</p>
              <div className={styles.tagRow}>
                {s.tags.map(t => <span key={t} className={styles.tag}>{t}</span>)}
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Recommendations */}
      <motion.div variants={fade} className={styles.section}>
        <h2 className={styles.sectionTitle}>Recommendations</h2>
        <div className={styles.recoCards}>
          {[
            {
              name: "Shyam Daraboina",
              role: "Director, Social Data Platforms Analytics",
              company: "Fidelity Investments",
              date: "December 2025",
              initial: "S",
              bg: "#fef3c7",
              color: "#92400e",
              text: "Nirmal helped us with some of the social analytics work here at Fidelity. Right from the get go, he was very professional and thoughtful about the work he touched and I was pleasantly surprised to know that this was his first corporate job in the US. He is very inquisitive about the data and analysis we do here and picked up social media analytics & data nuances in no time, which is not easy due to its complex and unstructured nature. He was able to bring new technical dimensions to the regular analyses, demonstrating his out-of-box thinking. Nirmal has strong technical skills especially in data wrangling, manipulation and modeling — an asset to any team solving complex analytics questions for marketing stakeholders. His story telling ability is the icing on the cake which should take him to good heights in his analytics career. I would strongly recommend Nirmal for any analytics team that wants a technically savvy, intellectually curious and a quick learner that can effectively present analytics solutions to solve a complex business question.",
            },
            {
              name: "Jennifer LaPlaca Sherman",
              role: "Director, Marketing Measurement & Analytics",
              company: "Fidelity Investments",
              date: "November 2025",
              initial: "J",
              bg: "#ccfbf1",
              color: "#0f5a4e",
              text: "Nirmal was an excellent addition to our Analytics team during his time as a Co-op. He is a very quick learner and provided detailed and digestible marketing insights for our team and business stakeholders. He is always eager to learn more and not afraid to step outside of his comfort zone. Thank you for all your support over the last 6 months, Nirmal!",
            },
          ].map((r, i) => (
            <div key={i} className={styles.recoCard}>
              <p className={styles.recoText}>&ldquo;{r.text}&rdquo;</p>
              <div className={styles.recoFooter}>
                <div className={styles.recoInitial} style={{ background: r.bg, color: r.color }}>{r.initial}</div>
                <div className={styles.recoAuthor}>
                  <span className={styles.recoName}>{r.name}</span>
                  <span className={styles.recoRole}>{r.role} · {r.company}</span>
                </div>
                <span className={styles.recoDate}>{r.date}</span>
              </div>
            </div>
          ))}
        </div>
        <a
          href="https://www.linkedin.com/in/nirmalkumartk/details/recommendations/"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.recoLinkedIn}
        >
          View on LinkedIn ↗
        </a>
      </motion.div>

      {/* Location & Work Eligibility */}
      <motion.div variants={fade} className={styles.section}>
        <h2 className={styles.sectionTitle}>Location &amp; Work Eligibility</h2>
        <div className={styles.eligibilityGrid}>
          <div className={styles.eligibilityCard}>
            <div className={styles.eligibilityCardHeader}>
              <span className={styles.eligibilityIcon}>🇺🇸</span>
              <strong>United States</strong>
            </div>
            <p className={styles.eligibilityDesc}>
              Authorized to work on <strong>OPT + STEM extension</strong> (up to 3 years) immediately.{" "}
              <strong>No sponsorship needed to start.</strong> Eligible for H-1B sponsorship thereafter.
              No employer fee required to transition from F1 to H-1B.
            </p>
          </div>
          <div className={styles.eligibilityCard}>
            <div className={styles.eligibilityCardHeader}>
              <span className={styles.eligibilityIcon}>📍</span>
              <strong>Location Preference</strong>
            </div>
            <p className={styles.eligibilityDesc}>
              Based in Boston, MA. Open to roles anywhere in the U.S. Open to hybrid or in-office.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Closing */}
      <motion.div variants={fade} className={styles.closing}>
        <hr className={styles.divider} />
        <p className={styles.closingText}>
          <em>Go through the Work and Projects sections to see what I&apos;ve built. If something resonates, reach out.</em>
        </p>
        <div className={styles.cta}>
          <Link href="/contact" className={`${styles.btnPrimary} ctaWhite`}>Get in touch →</Link>
        </div>
      </motion.div>

    </motion.div>
  );
}
