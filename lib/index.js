import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "体育赛事";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "list_sportevent",
    description: "列出 体育赛事 条目。",
    parameters: {},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => ({ output: [{"id":"world-cup","name":"世界杯","en":"FIFA World Cup"},{"id":"olympics-event","name":"奥运会","en":"Olympic Games"},{"id":"super-bowl","name":"超级碗","en":"Super Bowl"},{"id":"nba-finals","name":"NBA 总决赛","en":"NBA Finals"},{"id":"wimbledon","name":"温网","en":"Wimbledon"},{"id":"tour-de-france","name":"环法","en":"Tour de France"},{"id":"formula1","name":"一级方程式","en":"Formula 1"},{"id":"masters-golf","name":"高尔夫大师赛","en":"The Masters"},{"id":"champions-league","name":"欧冠","en":"Champions League"},{"id":"world-series","name":"世界大赛","en":"World Series"}] }))(args),
  }));
  ctx.tools.register(defineTool({
    name: "get_sportevent",
    description: "按 id 或名称查询 体育赛事 条目详情。",
    parameters: {"id":{"type":"string","required":true,"description":"条目 id 或名称"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => { const all = [
    { id: "world-cup", name: "世界杯", en: "FIFA World Cup", desc: "四年一届的足球盛事。" },
    { id: "olympics-event", name: "奥运会", en: "Olympic Games", desc: "全球综合性运动会。" },
    { id: "super-bowl", name: "超级碗", en: "Super Bowl", desc: "NFL 总决赛。" },
    { id: "nba-finals", name: "NBA 总决赛", en: "NBA Finals", desc: "篮球最高荣誉。" },
    { id: "wimbledon", name: "温网", en: "Wimbledon", desc: "最古老网球大满贯。" },
    { id: "tour-de-france", name: "环法", en: "Tour de France", desc: "顶级公路自行车赛。" },
    { id: "formula1", name: "一级方程式", en: "Formula 1", desc: "顶级赛车运动。" },
    { id: "masters-golf", name: "高尔夫大师赛", en: "The Masters", desc: "高尔夫四大满贯之一。" },
    { id: "champions-league", name: "欧冠", en: "Champions League", desc: "欧洲足球俱乐部顶级赛事。" },
    { id: "world-series", name: "世界大赛", en: "World Series", desc: "MLB 棒球总决赛。" }
  ]; const it = all.find((x) => x.id === a.id || x.name === a.id); if (!it) return { output: null }; return { output: it }; })(args),
  }));
}

export { apply, inject, name };
