import type { WorkProject } from "@/types/works";
import { site } from "@/config/site";

/** 実装済みの機能と今後の計画を混同しないよう、実績データを管理する。 */
export const works: WorkProject[] = [
  {
    id: "portfolio-platform",
    title: "Portfolio Platform",
    subtitle: "フルスタック開発 × AWS × 生成AI × DevOps",
    status: "公開環境構築済み・継続開発中",
    description: "自身の技術スタックや開発経験、制作実績を紹介するために構築したポートフォリオサイトです。これまで培ってきた技術や知識を活かし、フロントエンド・バックエンド開発から認証基盤、外部API連携、AWSを活用したインフラ構築まで一貫して手掛けています。GitHubと連携した開発活動の可視化や生成AIを活用したアシスタント機能など、技術力を実際の機能を通じて体験できるサイトを目指しています。また、CI/CDによる開発の効率化や監視・運用基盤の整備にも取り組み、実務を意識したシステム設計・開発を行っています。",
    facts: [
      { label: "担当範囲", value: "要件整理・設計・実装・構築・運用" },
      { label: "開発体制", value: "個人開発" },
      { label: "本番環境", value: "AWS 東京リージョン" },
      { label: "稼働予定", value: "毎日 08:00–20:00 JST" },
    ],
    technologies: [
      {
        title: "Frontend",
        items: [
          {
            name: "Next.js / App Router",
            detail:
              "サーバーコンポーネント、Route Handler、サーバー側API連携",
          },
          {
            name: "TypeScript",
            detail:
              "型定義によるデータ構造と通信契約の明確化",
          },
          {
            name: "React / Suspense",
            detail:
              "コンポーネント分割と非同期データ取得時のローディング表示",
          },
          {
            name: "React Hooks",
            detail:
              "useState・useEffectによる状態管理とライフサイクル制御",
          },
          {
            name: "Tailwind CSS",
            detail:
              "共通UIとレスポンシブな画面構成",
          },
          {
            name: "CSS Animation / Transition",
            detail:
              "ローディング演出、フェードアウト、発光・ホバーエフェクト",
          },
          {
            name: "Web Animations / requestAnimationFrame",
            detail:
              "ブラウザの描画タイミングに合わせたローディング演出の進捗制御",
          },
          {
            name: "Lucide React / React Icons",
            detail:
              "ブランドロゴ、ナビゲーション、各種UIアイコン",
          },
          {
            name: "SVG",
            detail:
              "ファビコンやベクターグラフィックスの表示",
          },
          {
            name: "Node.js 22 / npm",
            detail:
              "実行環境・依存関係管理・本番ビルド",
          },
        ],
      },
    ],
    features: [
      { title: "ユーザー認証", description: "Auth0によるログイン・ログアウト、登録、ソーシャルログイン、MFA、セッション管理を導入。AI機能へのアクセスをNext.js側で制御しています。" },
      { title: "GitHub開発活動の可視化", description: "年間コントリビューション、リポジトリ統計、Issue・PR・コミット、使用言語を取得。Java APIで外部通信と集計を担当し、キャッシュによって不要なAPI呼び出しを抑制しています。" },
      { title: "AI Assistant / RAG", description: "プロフィールやプロジェクトの知識を参照して回答を生成。会話コンテキスト、入力長、利用回数の制限、参照元表示を組み合わせ、週間・月間の開発進捗分析も提供します。" },
      { title: "CI/CD・予約デプロイ", description: "mainへの変更を契機に品質チェックとビルドを実施。OIDCでAWSへ認証し、SSM経由でデプロイ。EC2停止中は対象SHAをParameter Storeに記録し、起動後の定期処理で反映します。" },
      { title: "障害復旧・リトライ", description: "排他ロック、コミット検証、成果物バックアップ、ヘルスチェック、失敗時のロールバックを実装。最大3回・15分間隔のリトライ制御と手動リセットを整備しました。" },
      { title: "ログ・監視・通知", description: "systemdのログをrsyslogで振り分け、logrotateで世代管理。CloudWatchへ転送し、メトリクス、アラーム、ダッシュボード、SNS通知を設定しました。" },
      { title: "コスト管理", description: "単一EC2への集約、12時間稼働のスケジュール、月額30ドルのAWS Budgets設定により固定費と予算超過を管理する構成としました。" },
      { title: "ポートフォリオ・共通UI", description: "プロフィール、スキル、制作実績、ブログ・問い合わせの基本画面を整備。TOYOHASHI.ioとしてブランドデザインを統一し、共通レイアウト、ロゴコンポーネント、型定義を分離することで、保守性と拡張性を考慮した構成にしました。",},
      { title: "ローディングアニメーション", description: "サイトアクセス時にブランドロゴとプログレスバーを表示するオープニング演出を実装。React HooksとrequestAnimationFrameによる状態管理、CSSアニメーションによる発光・フェードアウト、アニメーション軽減設定への対応を組み合わせています。", },
      { title: "ブランドデザイン", description: "ダークネイビーとスカイブルーを基調としたUIデザインを採用。ヘッダー、フッター、ローディング画面、ファビコンのブランドイメージを統一しています。", },
    ],
    decisions: [
      { title: "責務分離とAPI保護", description: "UIと外部API処理を分離。NginxのみをWeb公開し、Next.jsとJava APIはループバックで接続することで、バックエンドやAPIキーの直接公開を避けています。" },
      { title: "認証情報の管理", description: "環境変数とIAMロールを利用し、GitHub Actionsには長期AWSアクセスキーを保存しない構成を採用しました。" },
      { title: "低コストと運用性の両立", description: "小規模な個人開発に合わせて単一EC2を採用。停止中にもデプロイ要求を保持する仕組みを作り、稼働時間の制約と自動化を両立させています。単一障害点が残ることは認識しています。" },
      { title: "変更失敗への備え", description: "デプロイ前の成果物保全、正常性確認、復旧処理を設計し、隔離したテスト環境でロールバックやリトライを検証しました。強制停止など一部の異常系は今後の検証対象です。" },
      { title: "再現性とドキュメント", description: "PlantUMLによる統合シーケンス図とAWS構築・運用手順書を作成。構築、CI/CD、監視、予算管理、復旧手順を整理し、実装済みと未確認の項目を区別しています。" },
      {
        title: "ブランド情報の一元管理",
        description:
          "サイト名、ブランド名、キャッチコピーを共通設定に集約。ブランドロゴを再利用可能なコンポーネントとして実装し、画面間のデザインの一貫性と保守性を確保しています。",
      },
      {
        title: "ユーザー体験とアクセシビリティ",
        description:
          "レスポンシブデザイン、キーボード操作時のフォーカス表示、ARIA属性、アニメーション軽減設定に対応。視覚的な演出だけでなく、利用環境に配慮した画面設計を行っています。",
      },
      {
        title: "クライアント・サーバーの責務分離",
        description:
          "Next.jsのサーバーコンポーネントを基本とし、ローディングアニメーションなどブラウザ上での状態管理が必要な機能のみをクライアントコンポーネントとして分離しています。",
      },
    ],
    links: [
      { label: "Frontend Repository", href: "https://github.com/makoto-toyohashi/portfolio-frontend" },
      { label: "Backend Repository", href: "https://github.com/makoto-toyohashi/portfolio-backend" },
      { label: "開発タスク / Issues", href: "https://github.com/makoto-toyohashi/portfolio-backend/issues" },
    ],
  },
];
