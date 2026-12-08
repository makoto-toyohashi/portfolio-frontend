
import copy from "@/data/copy/components-github-dashboard-view.json";
import type { GithubDashboard } from "@/types/github-dashboard";

/**
 * 月別コミット情報の型
 */
type MonthlyCommit = GithubDashboard["monthlyCommits"][number];

/**
 * プロジェクト進捗情報の型
 */
type ProjectProgress = GithubDashboard["projects"][number];

/**
 * 使用言語グラフの描画情報
 */
interface LanguageSegment {
  name: string;
  percentage: number;
  start: number;
  color: string;
}

/**
 * コンポーネントのプロパティ
 */
interface DashboardViewProps {
  data: GithubDashboard;
}

// 言語グラフのカラーパレット
const palette: string[] = [
  "#9570cf",
  "#f59e0b",
  "#a78bfa",
  "#34d399",
  "#f472b6",
  "#766683",
];

// 共通パネルスタイル
const panel =
  "rounded-2xl border border-[#e8dcef] bg-white p-4 sm:p-6";

/**
 * 数値を日本語形式に変換
 */
const fmt = (n: number): string => {
  return n.toLocaleString("ja-JP");
};

/**
 * 日時を日本時間に変換
 */
const formatDate = (value: string): string => {
  return new Date(value).toLocaleString("ja-JP", {
    timeZone: "Asia/Tokyo",
  });
};

/**
 * 使用言語の円グラフ描画データを生成
 */
function createLanguageSegments(
  languages: [string, number][]
): LanguageSegment[] {
  const total = languages.reduce(
    (sum, [, bytes]) => sum + bytes,
    0
  );

  // 言語データが存在しない場合
  if (total === 0) {
    return [];
  }

  return languages.map(
    ([name, bytes], index): LanguageSegment => {
      // 使用言語の割合
      const percentage = (bytes / total) * 100;

      // 円グラフの描画開始位置
      const previousBytes = languages
        .slice(0, index)
        .reduce((sum, [, value]) => sum + value, 0);

      const start = (previousBytes / total) * 100;

      return {
        name,
        percentage,
        start,
        color: palette[index % palette.length],
      };
    }
  );
}

/**
 * GitHubの統計情報を表示するダッシュボード
 */
export function DashboardView({
  data,
}: DashboardViewProps) {
  // リポジトリの統計情報
  const stats: [string, number][] = [
    ["Repositories", data.repositories],
    ["Stars", data.stars],
    ["Forks", data.forks],
    ["Issues", data.openIssues + data.closedIssues],
    [
      "Pull Requests",
      data.openPullRequests + data.closedPullRequests,
    ],
  ];

  // 使用言語情報を取得
  const languages: [string, number][] = Object.entries(
    data.languages
  )
    .filter(([, bytes]) => bytes > 0)
    .sort((a, b) => b[1] - a[1]);

  // 円グラフの描画データを生成
  const languageSegments: LanguageSegment[] =
    createLanguageSegments(languages);

  // 月別コミット情報
  const monthlyCommits: MonthlyCommit[] =
    data.monthlyCommits;

  // プロジェクト進捗情報
  const projects: ProjectProgress[] = data.projects;

  // 月別コミット数の最大値
  const max = Math.max(
    1,
    ...monthlyCommits.map((m) => m.count)
  );

  return (
    <section
      className="space-y-4"
      aria-label={copy.text001}
    >
      {/* ========================================
          GitHub統計情報
      ======================================== */}
      <div className={panel}>
        <h2 className="text-xl font-semibold">
          {copy.text002}
        </h2>

        <p className="mt-1 text-sm text-slate-600">
          {copy.text003}
        </p>

        <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-5">
          {stats.map(([label, value]) => (
            <div
              key={label}
              className="rounded-xl bg-white/60 p-3"
            >
              <p className="text-xs text-slate-600">
                {label}
              </p>

              <p className="mt-1 text-2xl font-semibold tabular-nums">
                {fmt(value)}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-3 text-xs text-slate-600">
          {`Issue: Open ${data.openIssues} / Closed ${data.closedIssues}　PR: Open ${data.openPullRequests} / Closed ${data.closedPullRequests}`}
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {/* ========================================
            月別コミット数
        ======================================== */}
        <section className={panel}>
          <h3 className="font-semibold">
            {copy.text004}
          </h3>

          <p className="mt-1 text-xs text-slate-600">
            {copy.text005}
          </p>

          <div className="mt-4 overflow-x-auto">
            <svg
              viewBox="0 0 360 150"
              className="w-full min-w-[300px]"
              role="img"
              aria-label={copy.text006}
            >
              {/* グラフの基準線 */}
              <path
                d="M8 120H352"
                stroke="#cbb9e0"
              />

              {/* 月別コミット数の棒グラフ */}
              {monthlyCommits.map(
                (m: MonthlyCommit, i: number) => {
                  const height = (m.count / max) * 95;

                  return (
                    <g key={m.month}>
                      <rect
                        x={10 + i * 29}
                        y={120 - height}
                        width={19}
                        height={height}
                        rx={2}
                        fill="#9570cf"
                      >
                        <title>
                          {`${m.month}: ${m.count} commits`}
                        </title>
                      </rect>

                      {/* コミット数 */}
                      <text
                        x={19 + i * 29}
                        y={Math.max(12, 115 - height)}
                        fill="#655475"
                        textAnchor="middle"
                        fontSize={9}
                      >
                        {String(m.count)}
                      </text>

                      {/* 月ラベル */}
                      <text
                        x={19 + i * 29}
                        y={137}
                        fill="#766683"
                        textAnchor="middle"
                        fontSize={9}
                      >
                        {m.month.slice(5)}
                      </text>
                    </g>
                  );
                }
              )}
            </svg>
          </div>

          {/* 集計対象期間 */}
          <p className="text-xs text-slate-600">
            {`${monthlyCommits[0]?.month ?? ""} ～ ${
              monthlyCommits.at(-1)?.month ?? ""
            }`}
          </p>
        </section>

        {/* ========================================
            使用言語の割合
        ======================================== */}
        <section className={panel}>
          <h3 className="font-semibold">
            {copy.text007}
          </h3>

          <p className="mt-1 text-xs text-slate-600">
            {copy.text008}
          </p>

          {languageSegments.length === 0 ? (
            <p className="mt-4 text-sm text-slate-600">
              {copy.text009}
            </p>
          ) : (
            <div className="mt-4 flex flex-wrap items-center gap-4">
              {/* 使用言語の円グラフ */}
              <svg
                viewBox="0 0 120 120"
                className="w-32 shrink-0"
                role="img"
                aria-label={copy.text010}
              >
                {/* 円グラフの背景 */}
                <circle
                  cx={60}
                  cy={60}
                  r={43}
                  fill="none"
                  stroke="#e8dcef"
                  strokeWidth={16}
                />

                {/* 言語ごとの描画領域 */}
                {languageSegments.map(
                  (segment: LanguageSegment) => (
                    <circle
                      key={segment.name}
                      cx={60}
                      cy={60}
                      r={43}
                      fill="none"
                      stroke={segment.color}
                      strokeWidth={16}
                      pathLength={100}
                      strokeDasharray={`${segment.percentage} ${
                        100 - segment.percentage
                      }`}
                      strokeDashoffset={-segment.start}
                      transform="rotate(-90 60 60)"
                    >
                      <title>
                        {`${segment.name}: ${segment.percentage.toFixed(1)}%`}
                      </title>
                    </circle>
                  )
                )}
              </svg>

              {/* 使用言語の凡例 */}
              <div className="min-w-0 flex-1 space-y-2">
                {languageSegments.map(
                  (segment: LanguageSegment) => (
                    <div
                      key={segment.name}
                      className="flex items-center gap-2 text-sm"
                    >
                      <span
                        className="h-3 w-3 shrink-0 rounded-full"
                        style={{
                          backgroundColor: segment.color,
                        }}
                      />

                      <span className="break-all">
                        {segment.name}
                      </span>

                      <span className="ml-auto tabular-nums text-slate-600">
                        {`${segment.percentage.toFixed(1)}%`}
                      </span>
                    </div>
                  )
                )}
              </div>
            </div>
          )}
        </section>
      </div>

      {/* ========================================
          プロジェクト進捗情報
      ======================================== */}
      <section className={panel}>
        <h3 className="font-semibold">
          {copy.text011}
        </h3>

        <p className="mt-1 text-xs text-slate-600">
          {copy.text012}
        </p>

        <div className="mt-4 space-y-4">
          {/* 対象プロジェクトが存在しない場合 */}
          {projects.length === 0 && (
            <p className="text-sm text-slate-600">
              {copy.text013}
            </p>
          )}

          {/* プロジェクトごとの進捗情報 */}
          {projects.map((p: ProjectProgress) => (
            <article
              key={p.name}
              className="rounded-xl border border-[#e8dcef] p-4"
            >
              <div className="flex flex-wrap justify-between gap-2">
                {/* GitHubリポジトリへのリンク */}
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="break-all text-violet-700 hover:underline"
                >
                  {p.name}
                </a>

                {/* Issue完了率 */}
                <span className="text-sm tabular-nums">
                  {p.issueCompletionPercent === null
                    ? copy.text014
                    : `${p.issueCompletionPercent.toFixed(1)}%`}
                </span>
              </div>

              {/* 進捗バー */}
              {p.issueCompletionPercent !== null && (
                <div
                  className="mt-3 h-2 overflow-hidden rounded-full bg-violet-100"
                  role="progressbar"
                  aria-label={`${p.name} Issue完了率`}
                  aria-valuenow={p.issueCompletionPercent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <div
                    className="h-full rounded-full bg-violet-600"
                    style={{
                      width: `${p.issueCompletionPercent}%`,
                    }}
                  />
                </div>
              )}

              {/* リポジトリの統計情報 */}
              <p className="mt-2 text-xs text-slate-600">
                {`Issue ${p.closedIssues}/${
                  p.openIssues + p.closedIssues
                } 完了 ・ Star ${p.stars} ・ Fork ${p.forks}`}
              </p>

              {/* 最終Push日時 */}
              <p className="mt-1 text-xs text-slate-600">
                {`最終push: ${
                  p.updatedAt
                    ? formatDate(p.updatedAt)
                    : copy.text015
                }`}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* 最終データ取得日時 */}
      <p className="text-xs text-slate-600">
        {`最終取得: ${formatDate(data.fetchedAt)} JST`}
      </p>
    </section>
  );
}
