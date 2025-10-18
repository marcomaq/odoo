import { Plugin } from "@html_editor/plugin";

export class BuilderOptionsTranslationPlugin extends Plugin {
    static id = "builderOptions";
    static shared = ["deactivateContainers", "getTarget", "updateContainers", "setNextTarget"];
    static dependencies = ["history"];

    resources = {
        step_added_handlers: ({ step, stepCommonAncestor }) => {
            if (step.type === "original") {
                step.extraStepInfos.currentTarget ??= stepCommonAncestor;
            } else if (step.type === "undo") {
                this.dispatchTo("reveal_target_handlers", step.extraStepInfos.currentTarget);
            } else if (step.type === "redo") {
                const targetEl =
                    step.extraStepInfos.nextTarget ?? step.extraStepInfos.currentTarget;
                if (targetEl) {
                    this.dispatchTo("reveal_target_handlers", targetEl);
                }
            }
        },
    };

    deactivateContainers() {}
    getTarget() {}
    updateContainers() {}
    setNextTarget(targetEl) {
        // Store the next target to activate in the current step.
        this.dependencies.history.setStepExtra("nextTarget", targetEl);
    }
}
