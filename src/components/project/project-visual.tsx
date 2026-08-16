import { ConnectAutoVisual } from "@/components/project/visuals/connect-auto-visual";
import { MagazordVisual } from "@/components/project/visuals/magazord-visual";
import { MaxbotVisual } from "@/components/project/visuals/maxbot-visual";
import type { ProjectVisualKind } from "@/data/projects";
import { cn } from "@/lib/utils";

type ProjectVisualProps = {
  kind: ProjectVisualKind;
  className?: string;
};

export function ProjectVisual({ kind, className }: ProjectVisualProps) {
  const visualClassName = cn("h-full w-full", className);

  switch (kind) {
    case "connect-auto":
      return <ConnectAutoVisual className={visualClassName} />;
    case "magazord":
      return <MagazordVisual className={visualClassName} />;
    case "maxbot":
      return <MaxbotVisual className={visualClassName} />;
  }
}
