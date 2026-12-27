import { mountVueIsland } from "@framework/ui/island";

import ProjectCosting from "./ProjectCosting.vue";
import "../popover.css";

export const mount = (el, context) => mountVueIsland(el, { ...context, component: ProjectCosting });
