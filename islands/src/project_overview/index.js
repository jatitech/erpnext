import { mountVueIsland } from "@framework/ui/island";

import ProjectOverview from "./ProjectOverview.vue";
import "../popover.css";

export const mount = (el, context) => mountVueIsland(el, { ...context, component: ProjectOverview });
