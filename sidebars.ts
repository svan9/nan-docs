import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

const sidebars: SidebarsConfig = {
  docsSidebar: [
    {
      type: "category",
      label: "Начало",
      link: { type: "doc", id: "intro/intro" },
      items: []
    },
    {
      type: "category",
      label: "Синтаксис",
      link: { type: "doc", id: "syntax/intro" },
      items: [
        "syntax/vars",
        "syntax/types",
        "syntax/funcs",
        "syntax/structs",
        "syntax/methods",
        "syntax/flags",
        "syntax/lambda",
        "syntax/embeds",
        "syntax/imports",
        "syntax/intro",
        "syntax/contract",
        "syntax/errors",
      ],
    },
  ],
};

export default sidebars;
