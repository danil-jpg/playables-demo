"use strict";

var CONFIG = {
  googlePlayUrl: "https://play.google.com/store/apps/details?id=games.urmobi.found.it",
  appStoreUrl: "https://apps.apple.com/us/app/found-it-hidden-object-game/id1643547847",
  amazonAppstoreUrl: "",
  I18: {
    locale: "auto",
    strings: {
      "PLAY NOW": {
        en: "PLAY NOW",
        de: "JETZT SPIELEN",
        fr: "JOUER MAINTENANT",
        ja: "今すぐプレイ",
        ko: "지금 플레이",
        es: "JUGAR AHORA",
        pt: "JOGAR AGORA",
        "zh-cn": "立即播放",
        "zh-tw": "立即播放"
      },
      "Choose the next level": {
        en: "Choose the next level",
        de: "Wähle das nächste Level",
        fr: "Choisissez le niveau suivant",
        ja: "次のレベルを選択",
        ko: "다음 레벨을 선택하세요",
        es: "Elige el siguiente nivel",
        pt: "Escolha o próximo nível",
        "zh-cn": "选择下一个级别",
        "zh-tw": "選擇下一個級別"
      },
      SUCCESS: {
        en: "SUCCESS",
        de: "ERFOLG",
        fr: "SUCCÈS",
        ja: "成功",
        ko: "성공",
        es: "ÉXITO",
        pt: "SUCESSO",
        "zh-cn": "成功",
        "zh-tw": "成功"
      },
      "I've tried 464 times but still can't find all %s pumpkin": {
        en: "I've tried 464 times but still can't find all %s pumpkin",
        de: "Ich habe es 464 Mal versucht, aber kann immer noch nicht alle %s Kürbisse finden",
        fr: "J'ai essayé 464 fois mais je ne trouve toujours pas tous les %s citrouilles",
        ja: "464回試したが、まだすべての%sかぼちゃを見つけられない",
        ko: "464번 시도했지만 여전히 모든 %s 호박을 찾을 수 없습니다",
        es: "He intentado 464 veces, pero aún no puedo encontrar todas las %s calabazas",
        pt: "Tentei 464 vezes, mas ainda não consigo encontrar todas as %s abóboras",
        "zh-cn": "我已经尝试了464次，但仍然找不到所有的%s南瓜",
        "zh-tw": "我已經嘗試了464次，但仍然找不到所有的%s南瓜"
      },
      "I've tried 464 times but still can't find all %s Pigs": {
        en: "I've tried 464 times but still can't find all %s Pigs",
        de: "Ich habe es 464 Mal versucht, aber kann immer noch nicht alle %s Schweine finden",
        fr: "J'ai essayé 464 fois mais je ne trouve toujours pas tous les %s cochons",
        ja: "464回試したが、まだすべての%s豚を見つけられない",
        ko: "464번 시도했지만 여전히 모든 %s 돼지를 찾을 수 없습니다",
        es: "He intentado 464 veces, pero aún no puedo encontrar todos los %s cerdos",
        pt: "Tentei 464 vezes, mas ainda não consigo encontrar todos os %s porcos",
        "zh-cn": "我已经尝试了464次，但仍然找不到所有的%s猪",
        "zh-tw": "我已經嘗試了464次，但仍然找不到所有的%s豬"
      }
    }
  },
  application: {
    showFPS: false,
    variant: "citypig",
    //default,1tap,short,citypig,citypig-short,citypig-1tap , citypumpkin,citypumpkin-short,citypumpkin-1tap,circuspumpkin,circuspumpkin-short ,circuspumpkin-1tap
    amount: 10
  }
};