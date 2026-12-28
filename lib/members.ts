export type Member = {
  id: string;
  name: string;
  role?: string;
  description: string;
  avatar?: string;
  x?: string;
};

/**
 * 運営メンバー一覧
 *
 * 追加例:
 * {
 *   id: "example-member",
 *   name: "メンバー名",
 *   role: "モデレーター",
 *   description: "自己紹介や担当している活動など。",
 *   avatar: "https://avatars.githubusercontent.com/u/246628304?v=4",
 *   x: "https://x.com/username",
 * }
 */
export const members: Member[] = [
  {
    id: "kaitomotake",
    name: "KaiTomotake",
    role: "オーナー",
    description:
      "Rust Developers JPの発起人です。最終的な意思決定および外部広報、Discord管理を担当しています。",
    avatar: "https://avatars.githubusercontent.com/u/246628304?v=4",
    x: "https://x.com/kaitomotake",
  },
  {
    id: "hinshiba8245",
    name: "hinshiba",
    role: "モデレーター",
    description:
      "Rust Developers JPの企画と総務みたいな部分を担当しています．組込みシステムやエミュレータ，言語処理系の開発が好きです．",
    avatar: "https://avatars.githubusercontent.com/u/105423175?v=4",
    x: "https://x.com/hinshiba",
  },
  {
    id: "rxkv",
    name: "eris",
    role: "モデレーター",
    description:
      "",
    avatar: "https://avatars.githubusercontent.com/u/250676896?v=4",
    x: "https://x.com/eris_dev",
  },
  {
    id: "nairondev",
    name: "ねこDev",
    role: "スタッフ",
    description:
      "Rust Developers JPのDiscordBotを管理と開発を担当しています。よろしくお願いします。",
    avatar: "https://avatars.githubusercontent.com/u/214091761?v=4",
    x: "https://x.com/nekoroyu123",
  },
  {
    id: "cordx56",
    name: "cordx56",
    role: "スタッフ",
    description:
      "Rustの型システム、借用検査が研究対象。イベント支援、各種相談役担当。",
    avatar: "https://avatars.githubusercontent.com/u/23298744?v=4",
    x: "https://x.com/cordx56",
  },
  {
    id: "kotuko_humibana",
    name: "こつ子",
    role: "スタッフ",
    description:
      "Rust Developer JPで色々してる。主にRustは組み込みで使ってる。",
    avatar: "https://avatars.githubusercontent.com/u/96937973?v=4",
    x: "https://x.com/KotukoHumibana",
  },
];
