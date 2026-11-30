"use client";

import { useState } from "react";
import { Toggle, ToggleGroup } from "@/components/control-ui/ui/toggle";

export function PrimitiveToggleSlideExample() {
  const [range, setRange] = useState<string[]>(["week"]);

  return (
    <ToggleGroup indicator="slide" value={range} onValueChange={setRange} aria-label="Date range">
      <Toggle value="day" variant="quiet">
        Day
      </Toggle>
      <Toggle value="week" variant="quiet">
        Week
      </Toggle>
      <Toggle value="month" variant="quiet">
        Month
      </Toggle>
      <Toggle value="quarter" variant="quiet">
        Quarter
      </Toggle>
    </ToggleGroup>
  );
}
