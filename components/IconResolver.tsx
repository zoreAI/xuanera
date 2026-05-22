// Look up an icon component by string key (used by data-driven sections).
import * as Icons from "./Icons";
import type { SVGProps } from "react";

type IconComponent = (p: SVGProps<SVGSVGElement> & { size?: number }) => JSX.Element;

export function getIcon(key: string): IconComponent {
  const map = Icons as unknown as Record<string, IconComponent>;
  return map[key] ?? map.IconSparkle;
}

export function IconByKey({
  iconKey,
  ...rest
}: SVGProps<SVGSVGElement> & { iconKey: string; size?: number }) {
  const Cmp = getIcon(iconKey);
  return <Cmp {...rest} />;
}
