// Name: Some values relative to the window
// ID: somenumbers
// Description: Some values relative to the window
// By: GarboMuffin
// Modified by: Ye Chengbing
// License: MIT AND MPL-2.0

/* generated l10n code */
Scratch.translate.setup({
    "zh-cn": {
        "_Some numbers": "数值",
        "_width": "宽度",
        "_height": "高度",
        "_stage [dimension]": "舞台的[dimension]",
        "_x of stage [percent]%": "舞台的x的[percent]%",
        "_y of stage [percent]%": "舞台的y的[percent]%",
        "_size of stage [percent]%": "舞台的大小的[percent]%"
    }
});
/* end generated l10n code */

(function (Scratch) {
  "use strict";

  if (!Scratch.extensions.unsandboxed) {
    throw new Error("Some numbers extension needs to be run unsandboxed");
  }

  class SomeNumbers {
    getInfo() {
      return {
        id: "somenumbers",
        name: Scratch.translate("Some numbers"),
        color1: "#8c9abf",
        color2: "#7d8aab",
        color3: "#6f7b99",
        blocks: [
          // 原积木：获取舞台宽/高
          {
            opcode: "getDimension",
            text: Scratch.translate("stage [dimension]"),
            blockType: Scratch.BlockType.REPORTER,
            arguments: {
              dimension: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: "width",
                menu: "dimension",
              },
            },
          },
          // 新增：舞台的x的()%
          {
            opcode: "getXPercent",
            text: Scratch.translate("x of stage [percent]%"),
            blockType: Scratch.BlockType.REPORTER,
            arguments: {
              percent: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 50,
              },
            },
          },
          // 新增：舞台的y的()%
          {
            opcode: "getYPercent",
            text: Scratch.translate("y of stage [percent]%"),
            blockType: Scratch.BlockType.REPORTER,
            arguments: {
              percent: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 50,
              },
            },
          },
          // 新增：舞台的大小的()%
          {
            opcode: "getSizePercent",
            text: Scratch.translate("size of stage [percent]%"),
            blockType: Scratch.BlockType.REPORTER,
            arguments: {
              percent: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 100,
              },
            },
          },
        ],
        menus: {
          dimension: {
            acceptReporters: true,
            items: [
              {
                text: Scratch.translate("width"),
                value: "width",
              },
              {
                text: Scratch.translate("height"),
                value: "height",
              },
            ],
          },
        },
      };
    }

    // 原方法
    getDimension({ dimension }) {
      if (dimension === "width") {
        return Scratch.vm.runtime.stageWidth;
      } else if (dimension === "height") {
        return Scratch.vm.runtime.stageHeight;
      }
      return 0;
    }

    // 新增：舞台的x的()%
    getXPercent({ percent }) {
      const p = Scratch.Cast.toNumber(percent);
      const w = Scratch.vm.runtime.stageWidth;
      return (w / 100) * p - (w / 2);
    }

    // 新增：舞台的y的()%
    getYPercent({ percent }) {
      const p = Scratch.Cast.toNumber(percent);
      const h = Scratch.vm.runtime.stageHeight;
      return (h / 100) * p - (h / 2);
    }

    // 新增：舞台的大小的()%
    getSizePercent({ percent }) {
      const p = Scratch.Cast.toNumber(percent);
      const w = Scratch.vm.runtime.stageWidth;
      const h = Scratch.vm.runtime.stageHeight;
      return (w * h / 100000) * p;
    }
  }

  Scratch.extensions.register(new SomeNumbers());
})(Scratch);