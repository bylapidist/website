import "server-only";
import Link from "next/link";
import { getAllArticles } from "@/lib/articles";
import {
    buildHomePageStructuredData,
    buildMetadata,
    formatDate,
} from "@/utils";
import styles from "./page.module.scss";

const DESCRIPTION =
    "Staff engineer building AI tooling, MCP apps, and generative UI, backed by fifteen years of frontend platforms and design systems work.";

export const metadata = buildMetadata({
    description: DESCRIPTION,
    canonical: "/",
    openGraph: { images: [{ url: "/opengraph-image" }] },
    twitter: { images: ["/twitter-image"] },
});

const PROJECTS = [
    {
        name: "@lapidist/dtif",
        desc: "A JSON format for exchanging design tokens. Standardises colour, typography, and spacing so design, code, and automation stay in sync.",
        url: "https://github.com/bylapidist/dtif",
    },
    {
        name: "@lapidist/dtifx",
        desc: "A production toolkit for DTIF: diffing, builds, and audits that keep tokens, components, and policies aligned.",
        url: "https://github.com/bylapidist/dtifx",
    },
    {
        name: "@lapidist/design-lint",
        desc: "A design-system-aware linter for JavaScript, TypeScript, and CSS. Validates tokens and component usage to keep every interface consistent.",
        url: "https://github.com/bylapidist/design-lint",
    },
];

export default async function Page() {
    const allArticles = await getAllArticles();
    const recentArticles = allArticles.slice(0, 3);
    const datePublished =
        allArticles[allArticles.length - 1]?.date ??
        new Date().toISOString().split("T")[0];

    return (
        <>
            <script
                id="structured-data"
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(
                        buildHomePageStructuredData(datePublished),
                    ),
                }}
            />

            {/* HERO */}
            <section className={styles.heroSection}>
                <div data-reveal className={styles.heroCard}>
                    <span
                        aria-hidden="true"
                        className={styles.heroAccentLine}
                    />
                    <p className={styles.heroEyebrow}>Staff Engineer</p>
                    <h1 className={styles.heroHeading}>
                        I build frontend platforms for AI products, and the
                        design systems that hold them together.
                    </h1>
                    <p className={styles.heroIntro}>
                        Today that means AI tooling, MCP apps, and generative
                        UI. Fifteen years of design systems work taught me how
                        to keep an interface coherent, even when a model is the
                        one assembling it.
                    </p>
                </div>
            </section>

            {/* NOW */}
            <section className={styles.nowSection}>
                <div data-reveal className={styles.nowGrid}>
                    <h2 className={styles.nowLabel}>Now</h2>
                    <p className={styles.nowText}>
                        I&apos;m currently a Staff Engineer at{" "}
                        <a
                            href="https://codat.io/"
                            target="_blank"
                            rel="noopener noreferrer"
                            data-no-ext-icon
                        >
                            Codat
                        </a>
                        , working on AI tooling, MCP apps, and generative UI.
                        Alongside it I maintain Lapidist, an open-source
                        toolchain for design tokens, and write about the craft
                        of building interfaces that don&apos;t rot.
                    </p>
                </div>
            </section>

            {/* SELECTED WRITING */}
            <section
                aria-labelledby="writing-heading"
                className={styles.writingSection}
            >
                <div data-reveal className={styles.sectionHeader}>
                    <h2 id="writing-heading" className={styles.sectionTitle}>
                        Selected writing
                    </h2>
                    <Link href="/articles" className={styles.sectionAllLink}>
                        All writing →
                    </Link>
                </div>
                <div className={styles.articleGrid}>
                    {recentArticles.map(
                        ({
                            year,
                            slug,
                            title,
                            description,
                            date,
                            tags,
                            readingTime,
                        }) => (
                            <Link
                                key={`${year}-${slug}`}
                                href={`/articles/${year}/${slug}`}
                                data-reveal
                                className={styles.articleCard}
                            >
                                <p className={styles.articleDate}>
                                    {formatDate(date)}
                                </p>
                                <h3 className={styles.articleTitle}>{title}</h3>
                                <p className={styles.articleDesc}>
                                    {description}
                                </p>
                                <p className={styles.articleMeta}>
                                    {tags.join(", ")}
                                    {tags.length > 0 && readingTime
                                        ? " · "
                                        : ""}
                                    {readingTime}
                                </p>
                            </Link>
                        ),
                    )}
                </div>
            </section>

            {/* OPEN SOURCE */}
            <section
                id="projects"
                aria-labelledby="os-heading"
                className={styles.projectsSection}
            >
                <div data-reveal className={styles.projectsHeader}>
                    <h2 id="os-heading" className={styles.sectionTitle}>
                        Open source
                    </h2>
                    <p className={styles.projectsDesc}>
                        Tooling I build and maintain for the people who maintain
                        design systems.
                    </p>
                </div>
                <div className={styles.projectGrid}>
                    {PROJECTS.map((p) => (
                        <a
                            key={p.name}
                            href={p.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-no-ext-icon
                            data-reveal
                            className={styles.projectCard}
                        >
                            <h3 className={styles.projectName}>{p.name}</h3>
                            <p className={styles.projectDesc}>{p.desc}</p>
                            <span className={styles.projectCta}>
                                View repository →
                            </span>
                        </a>
                    ))}
                </div>
            </section>
        </>
    );
}
