import "server-only";
import { Feed } from "feed";
import { getAllArticles } from "@/lib/articles";

const BASE_URL = "https://lapidist.net";
const SITE_TITLE =
    "Brett Dorrans – Staff Engineer: AI Tooling, MCP Apps & Generative UI";
const SITE_DESCRIPTION =
    "Writing on AI tooling, MCP apps, generative UI, and the frontend platforms and design systems that hold them together.";

export const dynamic = "force-static";

export async function GET() {
    const articles = await getAllArticles();

    const feed = new Feed({
        title: SITE_TITLE,
        description: SITE_DESCRIPTION,
        id: BASE_URL,
        link: BASE_URL,
        language: "en-GB",
        image: `${BASE_URL}/opengraph-image`,
        copyright: `${String(new Date().getFullYear())} Brett Dorrans`,
        updated: articles.length > 0 ? new Date(articles[0].date) : new Date(),
    });

    articles.forEach(({ title, description, year, slug, date, author }) => {
        feed.addItem({
            title,
            id: `${BASE_URL}/articles/${year}/${slug}/`,
            link: `${BASE_URL}/articles/${year}/${slug}/`,
            description,
            author: author.name
                ? [{ name: author.name, link: author.url }]
                : undefined,
            date: new Date(date),
        });
    });

    return new Response(feed.atom1(), {
        headers: {
            "Content-Type": "application/atom+xml; charset=utf-8",
        },
    });
}
