// Stand-in for the @hatch/space-sdk/fields macro in the
// standalone build. Inside Muse the macro derives input
// limits from each action's request schema at build time;
// here the few fields the UI spreads are written out with the
// same limits (keep in sync with server/src/actions.ts and
// server/src/online.ts).

export function actionFields() {
  return {
    generateCard: { name: { maxLength: 96, required: true } },
    saveDeck: { name: { maxLength: 40, required: true } },
    setPlayerProfile: { name: { maxLength: 12, required: true } },
    onlineJoin: {
      name: { maxLength: 16, required: true },
      code: { maxLength: 12 },
    },
    // nda-aikotoba-fields-v1: あいことば画面が
    // FIELDS.redeemPassword.password を参照するのに
    // ここに無く、公開版で描画エラーになって画面が
    // 出なかった（2026-12-18）。serverのmax(48)と同期。
    redeemPassword: { password: { maxLength: 48, required: true } },
  };
}
