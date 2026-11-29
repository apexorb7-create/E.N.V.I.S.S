interface ApiReq {
  method?: string;
}

interface ApiRes {
  statusCode: number;
  setHeader: (name: string, value: string) => void;
  end: (body?: string) => void;
  status?: (code: number) => { json: (data: unknown) => void };
}

export default function handler(_req: ApiReq, res: ApiRes) {
  const payload = { status: "ok", runtime: "vercel", timestamp: new Date().toISOString() };
  if (typeof res.status === "function") {
    res.status(200).json(payload);
    return;
  }
  res.statusCode = 200;
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify(payload));
}
