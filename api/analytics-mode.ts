// Return only the measurement mode. Never expose the visitor's country or IP.
export default function handler(
  req: { headers: Record<string, string | string[] | undefined> },
  res: { setHeader(name: string, value: string): void; end(body: string): void },
) {
  res.setHeader("Cache-Control", "private, no-store");
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.end(req.headers["x-vercel-ip-country"] === "IN" ? "cookieless" : "off");
}
