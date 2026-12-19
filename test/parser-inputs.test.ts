import { expect, it } from "vitest";
import { parseSearchHtml } from "../src/parser.js";

it("split full-width case numbers from case titles", () => {
  const html = `<table class="search-result-table"><tbody><tr>
    <th><a href="/hanrei/88888/detail2/index.html">最高裁判例</a></th>
    <td><p>令和６（受）１２３ 損害賠償請求事件</p><p>令和6年5月15日<br/>最高裁判所</p></td>
    <td class="file-col"></td></tr></tbody></table>`;
  const result = parseSearchHtml(html, "https://www.courts.go.jp/hanrei/search2/index.html");
  expect(result.cases[0]).toMatchObject({ caseNumber: "令和６（受）１２３", caseName: "損害賠償請求事件" });
  const wrapped = parseSearchHtml(
    html.replace("損害賠償請求事件", "損害賠償<br/>請求事件"),
    "https://www.courts.go.jp/hanrei/search2/index.html"
  );
  expect(wrapped.cases[0]).toMatchObject({ caseNumber: "令和６（受）１２３", caseName: "損害賠償 請求事件" });
});
