import { ToolbarSelect } from "@/components/ui";
import { aspectRatioOptions, qualityOptions, styleOptions } from "@/config/generator";

export function PromptToolbar() {
  return (
    <div className="grid gap-3 md:grid-cols-3">
      <ToolbarSelect label={aspectRatioOptions[0].label} />
      <ToolbarSelect label={qualityOptions[0].label} />
      <ToolbarSelect label={styleOptions[0].label} />
    </div>
  );
}
