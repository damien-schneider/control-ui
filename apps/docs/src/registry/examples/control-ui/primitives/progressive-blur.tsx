"use client";

import { DirectionProvider } from "@base-ui/react/direction-provider";
import { useId, useState } from "react";
import { Button } from "@/components/control-ui/ui/button";
import { Label } from "@/components/control-ui/ui/label";
import { ProgressiveBlur, type ProgressiveBlurSide } from "@/components/control-ui/ui/progressive-blur";
import { ScrollArea } from "@/components/control-ui/ui/scroll-area";
import { Switch } from "@/components/control-ui/ui/switch";
import { Toggle, ToggleGroup } from "@/components/control-ui/ui/toggle";
import { Heading, Text } from "@/components/control-ui/ui/typography";

const blurSides: { side: ProgressiveBlurSide; label: string }[] = [
  { side: "top", label: "Top" },
  { side: "bottom", label: "Bottom" },
  { side: "inline-start", label: "Start" },
  { side: "inline-end", label: "End" },
];

const destinations = [
  "Kyoto, Japan",
  "Bergen, Norway",
  "Porto, Portugal",
  "Vancouver, Canada",
  "Copenhagen, Denmark",
  "Seoul, South Korea",
  "Edinburgh, Scotland",
  "Ljubljana, Slovenia",
  "Wellington, New Zealand",
  "Marrakesh, Morocco",
  "Buenos Aires, Argentina",
  "Stockholm, Sweden",
];

export function PrimitiveProgressiveBlurExample() {
  const visibilityId = useId();
  const [side, setSide] = useState<ProgressiveBlurSide>("bottom");
  const [visible, setVisible] = useState(true);

  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <ToggleGroup
          value={[side]}
          onValueChange={(next) => {
            const [nextSide] = next;
            if (nextSide) setSide(nextSide);
          }}
          aria-label="Blur edge"
          className="flex-wrap"
        >
          {blurSides.map((option) => (
            <Toggle key={option.side} value={option.side}>
              {option.label}
            </Toggle>
          ))}
        </ToggleGroup>
        <Label htmlFor={visibilityId} className="flex items-center gap-2">
          <Switch id={visibilityId} checked={visible} onCheckedChange={setVisible} aria-label="Show blur" />
          Blur
        </Label>
      </div>
      <div className="relative isolate overflow-hidden rounded-(--radius-panel) border border-border bg-background">
        <div className="flex flex-col gap-4 p-6">
          <Heading level={2} size="heading-3">
            A little further away.
          </Heading>
          <Text as="p" tone="muted">
            Details soften as they approach the edge. The surface stays transparent.
          </Text>
          <div
            aria-hidden="true"
            className="h-40 bg-[repeating-conic-gradient(var(--primary)_0%_25%,var(--muted)_0%_50%)] bg-size-[48px_48px]"
          />
          <Text as="p" size="caption" tone="muted">
            Soft light. Sharp details. Room to breathe.
          </Text>
        </div>
        <ProgressiveBlur side={side} visible={visible} />
      </div>
    </div>
  );
}

export function ProgressiveBlurScrollExample() {
  const blurId = useId();
  const maskId = useId();
  const [blur, setBlur] = useState(true);
  const [mask, setMask] = useState(true);

  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <div className="flex gap-5">
        <Label htmlFor={blurId} className="flex items-center gap-2">
          <Switch id={blurId} checked={blur} onCheckedChange={setBlur} aria-label="Progressive blur" />
          Blur
        </Label>
        <Label htmlFor={maskId} className="flex items-center gap-2">
          <Switch id={maskId} checked={mask} onCheckedChange={setMask} aria-label="Edge fade" />
          Fade
        </Label>
      </div>
      <ScrollArea blur={blur} mask={mask} lockAxis="x" maxHeight="260px" viewportProps={{ "aria-label": "Places to explore" }}>
        <ol className="flex flex-col gap-1 p-4">
          {destinations.map((destination, index) => (
            <li key={destination}>
              <Button className="w-full justify-start gap-3" variant="ghost">
                <Text tone="muted" numeric>
                  {String(index + 1).padStart(2, "0")}
                </Text>
                <span className="truncate">{destination}</span>
              </Button>
            </li>
          ))}
        </ol>
      </ScrollArea>
    </div>
  );
}

export function ProgressiveBlurHorizontalExample() {
  return (
    <DirectionProvider direction="rtl">
      <ScrollArea dir="rtl" blur lockAxis="y" className="w-full max-w-md" viewportProps={{ "aria-label": "Right-to-left destinations" }}>
        <div className="flex w-max gap-3 p-4">
          {destinations.map((destination) => (
            <Button key={destination} variant="surface" className="shrink-0">
              {destination}
            </Button>
          ))}
        </div>
      </ScrollArea>
    </DirectionProvider>
  );
}
