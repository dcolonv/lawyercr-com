import Link from "next/link";
import { CopyButton } from "@/components/CopyButton";
import { JsonLd } from "@/components/JsonLd";
import { Container, PageHeader } from "@/components/Page";
import { CheckedStamp } from "@/components/Stamp";
import { Mail } from "@/components/TextPage";
import { firms } from "@/data/firms";
import { isSponsored } from "@/lib/directory";
import { formatDate, joinList } from "@/lib/format";
import {
  CONNECT_CHECKED_ON,
  MCP_URL,
  connectFacts,
  connectGuides,
  inspectorCommand,
  type Snippet,
} from "@/lib/mcp/connect";
import { agentExamples, toolSummaries } from "@/lib/mcp/examples";
import { LEGACY_VERSIONS, MODERN_VERSION } from "@/lib/mcp/protocol";
import { createTools } from "@/lib/mcp/tools";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbs, graph } from "@/lib/structured-data";
import { siteConfig } from "@/site.config";

const path = "/agents";
const title = "Search the directory from your AI assistant";
const trail = [
  { href: "/", label: "Home" },
  { href: path, label: "AI agents" },
];

export const metadata = pageMetadata({
  title: "LawyerCR MCP server for Claude, ChatGPT and other AI agents",
  description:
    "Connect an AI assistant to LawyerCR’s MCP server and it can search law firms in Costa Rica by matter, region, language or embassy list. Free, read-only, no sign-in.",
  path,
  absoluteTitle: true,
});

/** Text to copy with its Copy button. The label says what it is or where it goes. */
function CopyBlock({ snippet }: { snippet: Snippet }) {
  return (
    <div>
      <p className="label">{snippet.label}</p>
      <div className="copy-block mt-1.5">
        <pre>{snippet.text}</pre>
        <CopyButton text={snippet.text} />
      </div>
    </div>
  );
}

export default function AgentsPage() {
  const tools = createTools().definitions;
  const anySponsor = firms.some(isSponsored);

  return (
    <>
      <PageHeader
        title={title}
        trail={trail}
        corner={<CheckedStamp date={CONNECT_CHECKED_ON} />}
        lead={
          <>
            {siteConfig.name} has an MCP server: a web address that an AI assistant such as Claude
            or ChatGPT connects to, so it can search the {firms.length} listed firms itself instead
            of answering from memory. It is free and read-only, and there is nothing to sign up
            for.
          </>
        }
      >
        {/* The page's one loud thing: the address, written on a form's line, and the way to take it. */}
        <div className="mt-10 max-w-[46rem]">
          <p className="label">Server address</p>
          {/* On a phone the address has the line to itself, so it is not broken in two. */}
          <div className="mt-1 flex flex-wrap items-end gap-x-5 gap-y-4">
            <p className="address-line min-w-0 flex-1 basis-full sm:basis-0">{MCP_URL}</p>
            <CopyButton
              text={MCP_URL}
              label="Copy address"
              className="rounded-[3px] border-2 border-ink !bg-ink !text-sheet hover:!border-stamp-deep hover:!bg-stamp-deep"
            />
          </div>
          <dl className="mt-6 space-y-1.5 text-[1.0625rem] leading-[1.5]">
            {connectFacts.slice(1).map((fact) => (
              <div key={fact.label} className="grid gap-x-6 sm:grid-cols-[9.5rem_1fr]">
                <dt className="label pt-[0.2em]">{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </PageHeader>

      <Container className="pb-16">
        <div className="prose">
          <h2>How to connect</h2>
          <p>
            Each set of steps comes from the maker&rsquo;s own instructions, read on{" "}
            {formatDate(CONNECT_CHECKED_ON, "long")}. Menus move, so each one links to the pages it
            was read on.
          </p>
        </div>
        <div className="mt-6 max-w-[52rem]">
          {connectGuides.map((guide, index) => (
            <details key={guide.id} name="agents-client" open={index === 0} className="disclosure">
              <summary>
                <h3 className="text-[1.375rem]">{guide.name}</h3>
              </summary>
              <div className="space-y-4">
                {guide.availability ? (
                  <p className="max-w-text text-[1.0625rem] leading-[1.55] text-muted">{guide.availability}</p>
                ) : null}
                {guide.steps ? (
                  <ol className="max-w-text list-decimal space-y-1.5 pl-[1.3em] marker:font-display marker:font-bold marker:text-stamp">
                    {guide.steps.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                ) : null}
                {(guide.snippets ?? []).map((snippet) => (
                  <CopyBlock key={snippet.label} snippet={snippet} />
                ))}
                <ul className="text-[1rem]">
                  {guide.sources.map((source) => (
                    <li key={source.url}>
                      <a href={source.url} target="_blank" rel="noopener" className="inline-block py-1">
                        {source.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </details>
          ))}
          <details name="agents-client" className="disclosure">
            <summary>
              <h3 className="text-[1.375rem]">Another assistant or tool</h3>
            </summary>
            <div className="space-y-4">
              <p className="max-w-text">
                Anything that can add a remote MCP server by its address will work. Look for
                &ldquo;MCP&rdquo;, &ldquo;connectors&rdquo; or &ldquo;tools&rdquo; in its settings
                and give it these:
              </p>
              <dl className="space-y-1.5 text-[1.0625rem] leading-[1.5]">
                {connectFacts.map((fact) => (
                  <div key={fact.label} className="grid gap-x-6 sm:grid-cols-[9.5rem_1fr]">
                    <dt className="label pt-[0.2em]">{fact.label}</dt>
                    <dd className="min-w-0 break-words">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </details>
        </div>

        <div className="prose">
          <h2>Questions to try</h2>
          <p>
            Paste one into your assistant once it is connected. Naming {siteConfig.name} in the
            question tells the assistant where to look.
          </p>
        </div>
        <ul className="mt-6 max-w-[52rem] space-y-3">
          {agentExamples.map((example) => (
            <li key={example.ask} className="copy-block">
              <p className="min-w-0 px-[0.9rem] py-3 text-[1.0625rem] leading-[1.5]">{example.ask}</p>
              <CopyButton text={example.ask} what="question" />
            </li>
          ))}
        </ul>

        <div className="prose">
          <h2>What an assistant can do with it</h2>
          <p>
            Your assistant can ask this site for the following. It decides when to, from what you
            ask it.
          </p>
        </div>
        <dl className="mt-6 max-w-[52rem] space-y-4 text-[1.0625rem] leading-[1.55]">
          {toolSummaries.map((item) => (
            <div key={item.tool} className="grid gap-x-6 gap-y-0.5 border-t border-rule pt-4 sm:grid-cols-[12rem_1fr]">
              <dt className="font-display text-[1.1875rem] font-bold [font-stretch:88%]">{item.label}</dt>
              <dd>{item.text}</dd>
            </div>
          ))}
        </dl>

        <div className="prose">
          <h2>What your assistant is given</h2>
          <ul>
            <li>
              <strong>The same facts as the site.</strong> Each entry states only what the
              firm&rsquo;s own website says, with the pages it was read on and the date.{" "}
              <Link href="/how-we-work">How we choose and check firms</Link>.
            </li>
            <li>
              <strong>Every match, A to Z.</strong> The server never picks a few. If your assistant
              shows you three firms out of sixteen, the choice was the assistant&rsquo;s, not ours.
              Ask it for the whole list.
            </li>
            <li>
              <strong>No recommendation.</strong> The server tells the assistant that a listing is
              not a recommendation and that there are no ratings or rankings to report.
            </li>
            <li>
              <strong>Sponsors are marked.</strong>{" "}
              {anySponsor
                ? "A firm that pays for a featured place on the website keeps its alphabetical place in these answers and is marked as a sponsor."
                : "There are no sponsored listings today. If there are, a sponsor keeps its alphabetical place in these answers and is marked as one."}
            </li>
          </ul>
          <p>
            An assistant can still misread or misquote what it is given. Before you call a firm,
            check the detail on the firm&rsquo;s own website, which every answer links to, and{" "}
            <Link href="/verify-a-lawyer">check the lawyer&rsquo;s license</Link>.
          </p>

          <h2>What reaches this site</h2>
          <p>
            Your assistant sends the search it decided to run: a legal matter, a region, a
            firm&rsquo;s name, a property value. It does not send your conversation. The site
            answers and keeps none of it: there is no account, no cookie and no record of what was
            asked. What you type to the assistant stays with the company that runs it.{" "}
            <Link href="/privacy">Privacy</Link>.
          </p>

          <h2>For developers</h2>
          <ul>
            <li>
              Streamable HTTP at the address above. Every POST gets one JSON response. There are
              no sessions and no event stream, so a GET answers 405.
            </li>
            <li>
              MCP revision {MODERN_VERSION}, which has no handshake, and through{" "}
              <code className="font-display">initialize</code> revisions {joinList([...LEGACY_VERSIONS])} for
              older clients.
            </li>
            <li>No authentication. Requests from any origin are allowed, so a browser client can call it.</li>
            <li>
              A result is JSON in one text block. A refusal comes back with{" "}
              <code className="font-display">isError</code> and says what to send instead.
            </li>
            <li>
              It serves the same public facts as the pages. Quote them with a link, and please do
              not use it to copy the directory wholesale. <Link href="/terms">Terms</Link>.
            </li>
          </ul>
        </div>

        <div className="table-wrap mt-6 max-w-[52rem]">
          <table>
            <caption className="sr-only">The server’s tools and their arguments</caption>
            <thead>
              <tr>
                <th scope="col">Tool</th>
                <th scope="col">Arguments</th>
              </tr>
            </thead>
            <tbody>
              {tools.map((tool) => {
                const names = Object.keys(tool.inputSchema.properties);
                const required = tool.inputSchema.required ?? [];
                return (
                  <tr key={tool.name}>
                    <th scope="row" className="font-display font-bold">
                      {tool.name}
                    </th>
                    <td>
                      {names.length === 0
                        ? "None"
                        : names
                            .map((name) => (required.includes(name) ? `${name} (required)` : name))
                            .join(", ")}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="mt-6 max-w-[52rem] space-y-4">
          <CopyBlock
            snippet={{
              label: "See the full descriptions and schemas with the official MCP Inspector",
              text: inspectorCommand,
            }}
          />
          <p className="max-w-text text-[1.0625rem] leading-[1.55]">
            Building on the Claude API or the Claude Agent SDK? Both take a remote MCP server by
            its address:{" "}
            <a href="https://platform.claude.com/docs/en/agents-and-tools/mcp-connector" target="_blank" rel="noopener">
              MCP connector
            </a>
            ,{" "}
            <a href="https://code.claude.com/docs/en/agent-sdk/mcp" target="_blank" rel="noopener">
              MCP in the Agent SDK
            </a>
            . Something not working, or a tool you need? Write to <Mail subject="MCP server" />.
          </p>
        </div>
      </Container>
      <JsonLd data={graph(breadcrumbs(trail))} />
    </>
  );
}
