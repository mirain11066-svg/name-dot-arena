// The player's own avatar types: 60 original dot-art
// standing figures (30 male / 30 female). The first 20
// (m01-m10 / f01-f10) are wizard, maid, samurai,
// astronaut and other original archetypes; the later 40
// (m11-m30 / f11-f30) are fantasy archetypes — knights,
// mages, elves, beastfolk, dragonkin, priests, thieves,
// bards and more. None are monster trainers. Each was
// generated one by one on a plain white background, then
// cut out by border flood-fill with fringe decontamination
// so the PNGs are fully transparent around and inside the
// figure (no white or green residue, no halo).
import avatarM01 from "./assets/avatar-m01.png";
import avatarM02 from "./assets/avatar-m02.png";
import avatarM03 from "./assets/avatar-m03.png";
import avatarM04 from "./assets/avatar-m04.png";
import avatarM05 from "./assets/avatar-m05.png";
import avatarM06 from "./assets/avatar-m06.png";
import avatarM07 from "./assets/avatar-m07.png";
import avatarM08 from "./assets/avatar-m08.png";
import avatarM09 from "./assets/avatar-m09.png";
import avatarM10 from "./assets/avatar-m10.png";
import avatarF01 from "./assets/avatar-f01.png";
import avatarF02 from "./assets/avatar-f02.png";
import avatarF03 from "./assets/avatar-f03.png";
import avatarF04 from "./assets/avatar-f04.png";
import avatarF05 from "./assets/avatar-f05.png";
import avatarF06 from "./assets/avatar-f06.png";
import avatarF07 from "./assets/avatar-f07.png";
import avatarF08 from "./assets/avatar-f08.png";
import avatarF09 from "./assets/avatar-f09.png";
import avatarF10 from "./assets/avatar-f10.png";
import avatarM11 from "./assets/avatar-m11.png";
import avatarM12 from "./assets/avatar-m12.png";
import avatarM13 from "./assets/avatar-m13.png";
import avatarM14 from "./assets/avatar-m14.png";
import avatarM15 from "./assets/avatar-m15.png";
import avatarM16 from "./assets/avatar-m16.png";
import avatarM17 from "./assets/avatar-m17.png";
import avatarM18 from "./assets/avatar-m18.png";
import avatarM19 from "./assets/avatar-m19.png";
import avatarM20 from "./assets/avatar-m20.png";
import avatarM21 from "./assets/avatar-m21.png";
import avatarM22 from "./assets/avatar-m22.png";
import avatarM23 from "./assets/avatar-m23.png";
import avatarM24 from "./assets/avatar-m24.png";
import avatarM25 from "./assets/avatar-m25.png";
import avatarM26 from "./assets/avatar-m26.png";
import avatarM27 from "./assets/avatar-m27.png";
import avatarM28 from "./assets/avatar-m28.png";
import avatarM29 from "./assets/avatar-m29.png";
import avatarM30 from "./assets/avatar-m30.png";
import avatarF11 from "./assets/avatar-f11.png";
import avatarF12 from "./assets/avatar-f12.png";
import avatarF13 from "./assets/avatar-f13.png";
import avatarF14 from "./assets/avatar-f14.png";
import avatarF15 from "./assets/avatar-f15.png";
import avatarF16 from "./assets/avatar-f16.png";
import avatarF17 from "./assets/avatar-f17.png";
import avatarF18 from "./assets/avatar-f18.png";
import avatarF19 from "./assets/avatar-f19.png";
import avatarF20 from "./assets/avatar-f20.png";
import avatarF21 from "./assets/avatar-f21.png";
import avatarF22 from "./assets/avatar-f22.png";
import avatarF23 from "./assets/avatar-f23.png";
import avatarF24 from "./assets/avatar-f24.png";
import avatarF25 from "./assets/avatar-f25.png";
import avatarF26 from "./assets/avatar-f26.png";
import avatarF27 from "./assets/avatar-f27.png";
import avatarF28 from "./assets/avatar-f28.png";
import avatarF29 from "./assets/avatar-f29.png";
import avatarF30 from "./assets/avatar-f30.png";

export type AvatarDef = {
  id: string;
  gender: "male" | "female";
  label: string;
  src: string;
};

export const AVATARS: AvatarDef[] = [
  { id: "m01", gender: "male", label: "魔法学園", src: avatarM01 },
  { id: "m02", gender: "male", label: "郵便配達", src: avatarM02 },
  { id: "m03", gender: "male", label: "パティシエ", src: avatarM03 },
  { id: "m04", gender: "male", label: "侍少年", src: avatarM04 },
  { id: "m05", gender: "male", label: "探偵青年", src: avatarM05 },
  { id: "m06", gender: "male", label: "宇宙飛行士", src: avatarM06 },
  { id: "m07", gender: "male", label: "トランペット", src: avatarM07 },
  { id: "m08", gender: "male", label: "海賊少年", src: avatarM08 },
  { id: "m09", gender: "male", label: "農家青年", src: avatarM09 },
  { id: "m10", gender: "male", label: "吸血鬼貴族", src: avatarM10 },
  { id: "f01", gender: "female", label: "魔女見習い", src: avatarF01 },
  { id: "f02", gender: "female", label: "カフェメイド", src: avatarF02 },
  { id: "f03", gender: "female", label: "侍少女", src: avatarF03 },
  { id: "f04", gender: "female", label: "宇宙飛行士", src: avatarF04 },
  { id: "f05", gender: "female", label: "パティシエール", src: avatarF05 },
  { id: "f06", gender: "female", label: "探偵少女", src: avatarF06 },
  { id: "f07", gender: "female", label: "海賊船長", src: avatarF07 },
  { id: "f08", gender: "female", label: "農家少女", src: avatarF08 },
  { id: "f09", gender: "female", label: "バレリーナ", src: avatarF09 },
  { id: "f10", gender: "female", label: "雪の女王", src: avatarF10 },
  { id: "m11", gender: "male", label: "騎士", src: avatarM11 },
  { id: "m12", gender: "male", label: "黒騎士", src: avatarM12 },
  { id: "m13", gender: "male", label: "炎の魔術師", src: avatarM13 },
  { id: "m14", gender: "male", label: "氷の魔導士", src: avatarM14 },
  { id: "m15", gender: "male", label: "エルフ弓手", src: avatarM15 },
  { id: "m16", gender: "male", label: "狼獣人", src: avatarM16 },
  { id: "m17", gender: "male", label: "竜人", src: avatarM17 },
  { id: "m18", gender: "male", label: "神官", src: avatarM18 },
  { id: "m19", gender: "male", label: "盗賊", src: avatarM19 },
  { id: "m20", gender: "male", label: "吟遊詩人", src: avatarM20 },
  { id: "m21", gender: "male", label: "勇者", src: avatarM21 },
  { id: "m22", gender: "male", label: "ドワーフ鍛冶", src: avatarM22 },
  { id: "m23", gender: "male", label: "死霊術師", src: avatarM23 },
  { id: "m24", gender: "male", label: "錬金術師", src: avatarM24 },
  { id: "m25", gender: "male", label: "槍騎士", src: avatarM25 },
  { id: "m26", gender: "male", label: "影の暗殺者", src: avatarM26 },
  { id: "m27", gender: "male", label: "空賊", src: avatarM27 },
  { id: "m28", gender: "male", label: "ドルイド", src: avatarM28 },
  { id: "m29", gender: "male", label: "バーバリアン", src: avatarM29 },
  { id: "m30", gender: "male", label: "王子", src: avatarM30 },
  { id: "f11", gender: "female", label: "女騎士", src: avatarF11 },
  { id: "f12", gender: "female", label: "聖騎士", src: avatarF12 },
  { id: "f13", gender: "female", label: "炎の魔術師", src: avatarF13 },
  { id: "f14", gender: "female", label: "氷の魔導姫", src: avatarF14 },
  { id: "f15", gender: "female", label: "エルフ弓手", src: avatarF15 },
  { id: "f16", gender: "female", label: "猫獣人", src: avatarF16 },
  { id: "f17", gender: "female", label: "竜人娘", src: avatarF17 },
  { id: "f18", gender: "female", label: "神殿巫女", src: avatarF18 },
  { id: "f19", gender: "female", label: "女盗賊", src: avatarF19 },
  { id: "f20", gender: "female", label: "吟遊詩人", src: avatarF20 },
  { id: "f21", gender: "female", label: "勇者少女", src: avatarF21 },
  { id: "f22", gender: "female", label: "ドワーフ鍛冶", src: avatarF22 },
  { id: "f23", gender: "female", label: "死霊術師", src: avatarF23 },
  { id: "f24", gender: "female", label: "錬金術師", src: avatarF24 },
  { id: "f25", gender: "female", label: "ワルキューレ", src: avatarF25 },
  { id: "f26", gender: "female", label: "影の暗殺者", src: avatarF26 },
  { id: "f27", gender: "female", label: "空賊", src: avatarF27 },
  { id: "f28", gender: "female", label: "ドルイド", src: avatarF28 },
  { id: "f29", gender: "female", label: "バーバリアン", src: avatarF29 },
  { id: "f30", gender: "female", label: "王女", src: avatarF30 },
];

export function avatarById(id: string | null | undefined): AvatarDef | null {
  if (!id) return null;
  return AVATARS.find((a) => a.id === id) ?? null;
}
