import { describe, expect, it } from "vitest"
import { pdfFromOpenAlex, pdfFromUnpaywall, publisherPdfCandidates } from "./fullText.ts"
import { FULL_TEXT_MISSING, previewFromCrossref, previewFromZenodo, resolvePublication, type FetchLike } from "./publication.ts"
import { normalizeZenodoRecord } from "../zenodo.ts"

function jsonResponse(url: string, body: unknown, status = 200) {
  return {
    ok: status >= 200 && status < 300,
    status,
    url,
    json: async () => body,
    text: async () => (typeof body === "string" ? body : JSON.stringify(body)),
  }
}

describe("open full text", () => {
  it("points an MDPI article at its /pdf file", () => {
    const urls = publisherPdfCandidates("10.3390/w14010001", {
      URL: "https://www.mdpi.com/2073-4441/14/1/1/htm",
      link: [{ URL: "https://www.mdpi.com/2073-4441/14/1/1/htm", "content-type": "text/html" }],
    })
    expect(urls).toContain("https://www.mdpi.com/2073-4441/14/1/1/pdf")
    const preview = previewFromCrossref("10.3390/w14010001", {
      title: ["Water treatment"],
      URL: "https://www.mdpi.com/2073-4441/14/1/1/htm",
      license: [{ URL: "https://creativecommons.org/licenses/by/4.0/" }],
      abstract: "<jats:p>A short abstract only.</jats:p>",
    })
    expect(preview.pdfUrl).toBe("https://www.mdpi.com/2073-4441/14/1/1/pdf")
    expect(preview.filename).toBe("paper.pdf")
  })

  it("builds the Copernicus article PDF link", () => {
    const urls = publisherPdfCandidates("10.5194/acp-23-1-2023", {
      URL: "https://acp.copernicus.org/articles/23/1/2023/",
    })
    expect(urls[0]).toBe("https://acp.copernicus.org/articles/23/1/2023/acp-23-1-2023.pdf")
  })

  it("builds the IOP open PDF from the DOI", () => {
    const urls = publisherPdfCandidates("10.1088/1361-6382/ae06ca", {
      URL: "https://iopscience.iop.org/article/10.1088/1361-6382/ae06ca",
    })
    expect(urls).toContain("https://iopscience.iop.org/article/10.1088/1361-6382/ae06ca/pdf")
  })

  it("uses Unpaywall for a Nature open PDF", async () => {
    expect(pdfFromUnpaywall({ best_oa_location: { url_for_pdf: "https://europepmc.org/articles/PMC1/pdf" } })).toBe("https://europepmc.org/articles/PMC1/pdf")
    const fetcher: FetchLike = async (url) => {
      if (url.includes("api.crossref.org")) {
        return jsonResponse(url, {
          message: {
            title: ["A nature letter"],
            URL: "https://www.nature.com/articles/s41586-020-2649-2",
            license: [{ URL: "https://creativecommons.org/licenses/by/4.0/" }],
            abstract: "<jats:p>Abstract only.</jats:p>",
          },
        })
      }
      if (url.includes("api.unpaywall.org")) return jsonResponse(url, { best_oa_location: { url_for_pdf: "https://europepmc.org/articles/PMC1/pdf" } })
      return jsonResponse(url, {}, 404)
    }
    const preview = await resolvePublication("10.1038/s41586-020-2649-2", fetcher)
    expect(preview.pdfUrls).toContain("https://www.nature.com/articles/s41586-020-2649-2.pdf")
    expect(preview.pdfUrls).toContain("https://europepmc.org/articles/PMC1/pdf")
  })

  it("uses a repository PDF when Unpaywall's best location has no file", () => {
    const pdf = pdfFromUnpaywall({
      best_oa_location: { url_for_pdf: null },
      oa_locations: [{ url_for_pdf: "https://dspace.example.edu/bitstreams/paper/download" }],
    })
    expect(pdf).toBe("https://dspace.example.edu/bitstreams/paper/download")
  })

  it("uses OpenAlex when Elsevier has no Crossref PDF", async () => {
    expect(pdfFromOpenAlex({ best_oa_location: { pdf_url: "https://www.sciencedirect.com/science/article/pii/S0960148125011630/pdfft" } })).toContain("sciencedirect.com")
    const fetcher: FetchLike = async (url) => {
      if (url.includes("api.crossref.org")) {
        return jsonResponse(url, {
          message: {
            title: ["Renewable energy paper"],
            URL: "https://www.sciencedirect.com/science/article/pii/S0960148125011630",
            license: [{ URL: "https://creativecommons.org/licenses/by/4.0/" }],
            abstract: "<jats:p>Abstract only.</jats:p>",
          },
        })
      }
      if (url.includes("api.unpaywall.org")) return jsonResponse(url, { best_oa_location: {} })
      if (url.includes("api.openalex.org")) {
        return jsonResponse(url, { best_oa_location: { pdf_url: "https://www.sciencedirect.com/science/article/pii/S0960148125011630/pdfft" } })
      }
      return jsonResponse(url, {}, 404)
    }
    const preview = await resolvePublication("10.1016/j.renene.2025.125163", fetcher)
    expect(preview.pdfUrl).toContain("sciencedirect.com")
    expect(preview.filename).not.toBe("abstract.txt")
  })

  it("refuses a closed paper instead of keeping the abstract", () => {
    expect(() =>
      previewFromCrossref("10.1000/closed", {
        title: ["Closed note"],
        abstract: "Only the abstract is public.",
      }),
    ).toThrow(FULL_TEXT_MISSING)
  })

  it("chooses the largest Zenodo PDF, which is the file paper-text uses", () => {
    const preview = previewFromZenodo(
      normalizeZenodoRecord({
        id: 22826,
        conceptrecid: "22826",
        doi: "10.5281/zenodo.22826",
        metadata: {
          title: "CODATA",
          publication_date: "2016-01-01",
          description: "Constants.",
          creators: [{ name: "Mohr, Peter" }],
          license: { id: "cc-by-4.0" },
        },
        files: [
          { key: "notes.txt", size: 2_000, links: { self: "https://zenodo.org/api/records/22826/files/notes.txt/content" } },
          { key: "supplement.pdf", size: 20_000, links: { self: "https://zenodo.org/api/records/22826/files/supplement.pdf/content" } },
          { key: "main.pdf", size: 900_000, links: { self: "https://zenodo.org/api/records/22826/files/main.pdf/content" } },
        ],
      }),
    )
    expect(preview.filename).toBe("main.pdf")
    expect(preview.pdfUrl).toContain("main.pdf")
  })
})
