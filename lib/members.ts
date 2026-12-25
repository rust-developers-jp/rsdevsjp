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
    id: "kai-tomotake",
    name: "Kai Tomotake",
    role: "オーナー",
    description:
      "Rust Developers JP の立ち上げ・運営を担当。イベントの企画・開催やコミュニティ運営を行っています。",
    avatar: "https://avatars.githubusercontent.com/u/246628304?v=4",
    x: "https://x.com/kaitomotake",
  },
  {
    id: "rion",
    name: "Rion",
    role: "モデレーター",
    description:
      "Rust Developers JPのウェブサイトの開発・運営を担当しています。",
    avatar: "https://avatars.githubusercontent.com/u/114809507?v=4",
    x: "https://x.com/ri0n_dev",
  },
  {
    id: "hinshiba",
    name: "hinshiba",
    role: "モデレーター",
    description:
      "Rust Developers JPのウェブサイトの開発・運営を担当しています。",
    avatar: "https://avatars.githubusercontent.com/u/105423175?v=4",
    x: "https://x.com/hinshiba",
  },
  {
    id: "uaaw",
    name: "eris",
    role: "モデレーター",
    description:
      "Rust Developers JPのウェブサイトの開発・運営を担当しています。",
    avatar: "https://avatars.githubusercontent.com/u/250676896?v=4",
    x: "https://x.com/eris_dev",
  },
  {
    id: "sharkbot-neko",
    name: "Neko",
    role: "スタッフ",
    description:
      "Rust Developers JPのウェブサイトの開発・運営を担当しています。",
    avatar: "https://avatars.githubusercontent.com/u/214091761?v=4",
    x: "https://x.com/nekoroyu123",
  },
  {
    id: "moyashi170607",
    name: "こつ子",
    role: "スタッフ",
    description:
      "Rust Developers JPのウェブサイトの開発・運営を担当しています。",
    avatar: "https://avatars.githubusercontent.com/u/96937973?v=4",
    x: "https://x.com/KotukoHumibana",
  },
  {
    id: "cordx56",
    name: "Yuki Okamoto",
    role: "スタッフ",
    description:
      "Rust Developers JPのウェブサイトの開発・運営を担当しています。",
    avatar: "https://avatars.githubusercontent.com/u/23298744?v=4",
    x: "https://x.com/cordx56",
  },
];
