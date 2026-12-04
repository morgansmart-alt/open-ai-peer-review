import { describe, expect, it } from "vitest"
import { officialCriteria } from "../../domain/officialCriteria.ts"
import { normalizeZenodoRecord } from "../zenodo.ts"
import { webChatModelId } from "./chatModel.ts"
import { choosePaperTextUrl } from "./paperText.ts"
import { FULL_TEXT_MISSING } from "./fullText.ts"
import { classifyPublication, doiFromOpenResearchPage, doiFromPublisherPage, normalizePublicationLink, previewFromCrossref, previewFromZenodo, resolvePublication, shouldUseFetchedText, textFromArticleXml, textMatchesPaper, type FetchLike } from "./publication.ts"
import { storedLocalReview } from "./standalone.ts"
import { submissionFromReview, validateWebChatSubmission } from "./submission.ts"

const zenodoJson = {
  id: 18916931,
  conceptrecid: "18916930",
  doi: "10.5281/zenodo.18916931",
  metadata: {
    title: "A public note",
    publication_date: "2026-03-09",
    description: "A claim a reader can check.",
    creators: [{ name: "Smart, Morgan" }],
    license: { id: "cc-by-4.0" },
  },
  files: [
    {
      key: "notes.pdf",
      size: 1200,
      links: { self: "https://zenodo.org/api/records/18916931/files/notes.pdf/content" },
    },
  ],
  links: { self_html: "https://zenodo.org/records/18916931" },
}

function jsonResponse(url: string, body: unknown, status = 200): Awaited<ReturnType<FetchLike>> {
  return {
    ok: status >= 200 && status < 300,
    status,
    url,
    headers: { get: () => "application/json" },
    json: async () => body,
    text: async () => (typeof body === "string" ? body : JSON.stringify(body)),
  }
}

describe("publication links", () => {
  it("classifies Zenodo, DOI, arXiv, and PDF links", () => {
    expect(classifyPublication("https://zenodo.org/records/18916931")).toMatchObject({ kind: "zenodo", recordId: "18916931" })
    expect(classifyPublication("https://zenodo.org/records/18916931/")).toMatchObject({ kind: "zenodo", recordId: "18916931" })
    expect(classifyPublication("https://zenodo.org/records/18916931?ln=en")).toMatchObject({ kind: "zenodo", recordId: "18916931" })
    expect(classifyPublication("https://zenodo.org/record/18916931")).toMatchObject({ kind: "zenodo", recordId: "18916931" })
    expect(classifyPublication("https://zenodo.org/doi/18916931")).toMatchObject({ kind: "zenodo", recordId: "18916931" })
    expect(classifyPublication("https://zenodo.org/doi/10.5281/zenodo.18916931")).toMatchObject({ kind: "zenodo", recordId: "18916931" })
    expect(classifyPublication("https://doi.org/10.5281/zenodo.18916931")).toMatchObject({ kind: "zenodo", recordId: "18916931" })
    expect(classifyPublication("https://doi.org/10.5281/zenodo.18916931/")).toMatchObject({ kind: "zenodo", recordId: "18916931" })
    expect(classifyPublication("https://doi.org/10.5281/zenodo.18916931?nosplash")).toMatchObject({ kind: "zenodo", recordId: "18916931" })
    expect(classifyPublication("https://doi.org/10.1038/s41586-020-2649-2").kind).toBe("doi")
    expect(classifyPublication("https://arxiv.org/abs/2201.00001")).toMatchObject({ kind: "arxiv", id: "2201.00001" })
    expect(classifyPublication("https://arxiv.org/pdf/2201.00001.pdf").kind).toBe("arxiv")
    expect(classifyPublication("https://example.com/paper.pdf").kind).toBe("pdf")
    expect(classifyPublication("hello").kind).toBe("unknown")
    expect(normalizePublicationLink("https://https://zenodo.org/records/437445")).toBe("https://zenodo.org/records/437445")
    expect(normalizePublicationLink("http://https://zenodo.org/records/437445")).toBe("https://zenodo.org/records/437445")
    expect(classifyPublication("https://https://zenodo.org/records/437445")).toMatchObject({ kind: "zenodo", recordId: "437445" })
    expect(classifyPublication("10.12688/openreseurope.19781.1").kind).toBe("doi")
    expect(classifyPublication("https://open-research-europe.ec.europa.eu/articles/6-221/v2")).toMatchObject({ kind: "ore" })
    expect(classifyPublication("https://ore.eu/article/view/1416/version/2372")).toMatchObject({ kind: "ore" })
    const ore = previewFromCrossref("10.12688/openreseurope.19781.1", {
      title: ["Cell motility influences microfluidics capturing in scRNA-seq"],
      author: [{ given: "Lara", family: "López-Escobar" }],
      license: [{ URL: "https://creativecommons.org/licenses/by/4.0/" }],
      link: [
        { URL: "https://open-research-europe.ec.europa.eu/articles/5-154/v1/xml", "content-type": "application/xml" },
        { URL: "https://ore.eu/ore/article/download/952/version/1656/3309", "content-type": "application/pdf" },
      ],
      abstract: "<jats:p>Microfluidic isolation methods.</jats:p>",
    })
    expect(ore.title).toContain("Cell motility")
    expect(ore.authors).toEqual(["Lara López-Escobar"])
    expect(ore.xmlUrl).toContain("open-research-europe.ec.europa.eu")
    expect(ore.pdfUrl).toBe("")
    expect(ore.note).toBeUndefined()
    expect(textMatchesPaper("Cell motility influences microfluidics capturing in scRNA-seq. López-Escobar measured capture.", ore.title, "López-Escobar")).toBe(true)
    expect(textMatchesPaper("The germ-cell determinants of Ascaris, Cyclops and Sagitta. Hegner described pole-disc granules in 1911.", ore.title, "López-Escobar")).toBe(false)
    const hegner = "The germ-cell determinants of Ascaris, Cyclops and Sagitta. Hegner described pole-disc granules in 1911. ".repeat(40)
    expect(shouldUseFetchedText(hegner, ore.title, "López-Escobar")).toBe(false)
    expect(shouldUseFetchedText("axis label only", ore.title, "López-Escobar")).toBe(true)
    expect(() =>
      previewFromCrossref("10.1000/closed", {
        title: ["Closed note"],
        abstract: "Only the abstract is public for this record and it is long enough to review.",
      }),
    ).toThrow(FULL_TEXT_MISSING)
  })

  it("reads title, authors, DOI, and the PDF link from a Zenodo payload", () => {
    const preview = previewFromZenodo(normalizeZenodoRecord(zenodoJson))
    expect(preview.title).toBe("A public note")
    expect(preview.authors).toEqual(["Smart, Morgan"])
    expect(preview.doi).toBe("10.5281/zenodo.18916931")
    expect(preview.pdfUrl).toContain("notes.pdf")
  })

  it("resolves a Zenodo URL, a doi.org redirect, an arXiv id, and a direct PDF", async () => {
    const fetcher: FetchLike = async (url) => {
      if (url.startsWith("https://zenodo.org/api/records/18916931")) return jsonResponse(url, zenodoJson)
      if (url.startsWith("https://doi.org/10.1038/")) return jsonResponse("https://zenodo.org/records/18916931", "")
      if (url.startsWith("https://doi.org/")) return jsonResponse("https://zenodo.org/records/18916931", "")
      if (url.startsWith("https://export.arxiv.org/")) {
        return jsonResponse(url, `<feed><entry><title>A toy paper</title><author><name>Ada Lovelace</name></author></entry></feed>`)
      }
      return jsonResponse(url, "", 404)
    }
    const zenodo = await resolvePublication("https://zenodo.org/records/18916931", fetcher)
    expect(zenodo.title).toBe("A public note")
    expect(zenodo.authors).toEqual(["Smart, Morgan"])
    const viaDoi = await resolvePublication("https://doi.org/10.1038/nature.1", fetcher)
    expect(viaDoi.doi).toBe("10.5281/zenodo.18916931")
    expect(viaDoi.title).toBe("A public note")
    const arxiv = await resolvePublication("https://arxiv.org/abs/2201.00001", fetcher)
    expect(arxiv.title).toBe("A toy paper")
    expect(arxiv.authors).toEqual(["Ada Lovelace"])
    expect(arxiv.pdfUrl).toBe("https://arxiv.org/pdf/2201.00001.pdf")
    const pdf = await resolvePublication("https://example.com/notes.pdf", fetcher)
    expect(pdf.filename).toBe("notes.pdf")
    expect(pdf.pdfUrl).toBe("https://example.com/notes.pdf")
  })

  it("resolves an Open Research Europe article page and its ore.eu redirect to the journal XML", async () => {
    const html = `<html><title>Hidden processing drivers of thermoelectric performance in tetrahedrites | Open Research Europe</title><a href="https://doi.org/10.12688/openreseurope.24147.2">10.12688/openreseurope.24147.2</a></html>`
    expect(doiFromOpenResearchPage(html)).toBe("10.12688/openreseurope.24147.2")
    const fetcher: FetchLike = async (url) => {
      if (url.includes("open-research-europe.ec.europa.eu/articles/6-221") || url.includes("ore.eu/article/view/1416")) {
        return jsonResponse("https://ore.eu/article/view/1416/version/2372", html)
      }
      if (url.startsWith("https://api.crossref.org/works/")) {
        return jsonResponse(url, {
          message: {
            title: ["Hidden processing drivers of thermoelectric performance in tetrahedrites"],
            author: [{ given: "Ada", family: "Lovelace" }],
            license: [{ URL: "https://creativecommons.org/licenses/by/4.0/" }],
            link: [
              { URL: "https://open-research-europe.ec.europa.eu/articles/6-221/v2/xml", "content-type": "application/xml" },
              { URL: "https://ore.eu/ore/article/download/1416/version/2372/1", "content-type": "application/pdf" },
            ],
            abstract: "<jats:p>Tetrahedrite processing changes the thermoelectric figure.</jats:p>",
          },
        })
      }
      return jsonResponse(url, "", 404)
    }
    for (const link of ["https://open-research-europe.ec.europa.eu/articles/6-221/v2", "https://ore.eu/article/view/1416/version/2372"]) {
      const preview = await resolvePublication(link, fetcher)
      expect(preview.doi).toBe("10.12688/openreseurope.24147.2")
      expect(preview.title).toContain("tetrahedrites")
      expect(preview.xmlUrl).toBe("https://open-research-europe.ec.europa.eu/articles/6-221/v2/xml")
      expect(preview.pdfUrl).toBe("")
    }
  })

  it("keeps Open Research Europe back matter in the text that is sent", () => {
    const xml = [
      "<article>",
      "<front><article-title>Tetrahedrites</article-title><p>Front abstract text about the figure of merit.</p></front>",
      "<body><p>The body measures the thermoelectric figure of merit.</p></body>",
      "<back><ref-list><ref>Smith 2019 thermoelectric reference.</ref></ref-list><sec><title>Data availability</title><p>The data are on Zenodo.</p></sec></back>",
      "</article>",
    ].join("")
    const text = textFromArticleXml(xml)
    expect(text).toContain("The body measures the thermoelectric figure of merit.")
    expect(text).toContain("Smith 2019 thermoelectric reference.")
    expect(text).toContain("The data are on Zenodo.")
    expect(text.length).toBeGreaterThan("The body measures the thermoelectric figure of merit.".length)
  })

  it("sends a Grok on X review that started from a Zenodo link, even when the text page is down", async () => {
    const recordId = "424242"
    const record = {
      ...zenodoJson,
      id: Number(recordId),
      doi: `10.5281/zenodo.${recordId}`,
      links: { self_html: `https://zenodo.org/records/${recordId}` },
    }
    const fetcher: FetchLike = async (url) => {
      if (url.startsWith(`https://zenodo.org/api/records/${recordId}`)) return jsonResponse(url, record)
      return jsonResponse(url, "", 404)
    }
    const preview = await resolvePublication(`https://zenodo.org/records/${recordId}/?ln=en`, fetcher)
    expect(preview.doi).toBe(`10.5281/zenodo.${recordId}`)
    expect(preview.url).toBe(`https://zenodo.org/records/${recordId}`)
    const stored = await storedLocalReview({
      providerId: "grok-x",
      criteria: officialCriteria,
      filename: preview.filename,
      report: {
        summary: "The record states a narrow claim and shows the weighing steps that support it, with the season limit written in the text.",
        scores: officialCriteria.criteria.map((criterion) => ({
          criterionId: criterion.id,
          score: 70,
          rationale: "Cited in the record.",
          citations: [{ quote: "A sentence from the record.", location: "results" }],
        })),
        overallScore: 70,
        ideaScore: 70,
        recommendation: "revise",
        scale: 100,
        strengths: [],
        majorIssues: [],
        minorIssues: [],
        questionsForAuthors: [],
        suggestedNextSteps: [],
      },
      publication: { title: preview.title, doi: preview.doi, url: preview.url, authors: preview.authors },
    })
    expect(stored.doi).toBe(`10.5281/zenodo.${recordId}`)
    expect(stored.paperUrl).toBe(`https://zenodo.org/records/${recordId}`)
    const modelId = webChatModelId("Grok on x.com", "Auto")
    stored.modelId = modelId
    const built = submissionFromReview(stored, modelId)
    expect(built.ok).toBe(true)
    if (!built.ok) return
    expect(built.submission.paper.doi).toBe(stored.doi)
    expect(built.submission.paper.url).toBe(stored.paperUrl)
    expect(built.submission.site).toBe(modelId)
    const server = validateWebChatSubmission(built.submission)
    expect(server.ok).toBe(true)
    const missing = await choosePaperTextUrl(recordId, async () => ({ status: 404, body: "<div id=\"root\"></div>" }))
    const down = await choosePaperTextUrl(recordId, async () => ({ status: 502, body: "" }))
    expect(missing).toBeNull()
    expect(down).toBeNull()
    expect(stored.doi).toBe(`10.5281/zenodo.${recordId}`)
    expect(stored.paperUrl).toBe(`https://zenodo.org/records/${recordId}`)
  })

  it("looks up an IOP, Nature, or MDPI DOI even when the publisher redirect cannot be followed", async () => {
    expect(classifyPublication("https://iopscience.iop.org/article/10.1088/1361-6382/ac3b9a")).toMatchObject({
      kind: "doi",
      doi: "10.1088/1361-6382/ac3b9a",
    })
    expect(classifyPublication("https://www.mdpi.com/2073-4441/14/1/1")).toMatchObject({ kind: "publisher" })
    expect(doiFromPublisherPage('<meta name="citation_doi" content="10.3390/w14010001" />')).toBe("10.3390/w14010001")
    const fetcher: FetchLike = async (url) => {
      if (url.startsWith("https://doi.org/")) throw new Error("Failed to fetch")
      if (url.startsWith("https://www.nature.com/")) {
        return {
          ok: true,
          status: 200,
          url,
          json: async () => ({}),
          text: async () => '<meta name="citation_doi" content="10.1038/s41586-020-2649-2" />',
        }
      }
      if (url.includes("api.crossref.org")) {
        return {
          ok: true,
          status: 200,
          url,
          text: async () => "",
          json: async () => ({
            message: {
              title: ["A nature letter"],
              author: [{ family: "Lee" }],
              abstract: "<jats:p>The abstract states the claim in enough words to review.</jats:p>",
              URL: "https://www.nature.com/articles/s41586-020-2649-2",
            },
          }),
        }
      }
      return { ok: false, status: 404, url, json: async () => ({}), text: async () => "" }
    }
    const fromDoi = await resolvePublication("10.1038/s41586-020-2649-2", fetcher)
    expect(fromDoi.title).toBe("A nature letter")
    expect(fromDoi.abstractText).toContain("abstract states the claim")
    const fromPage = await resolvePublication("https://www.nature.com/articles/s41586-020-2649-2", fetcher)
    expect(fromPage.doi).toBe("10.1038/s41586-020-2649-2")
  })
})
