import { describe, expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { SkinProvider } from "@/components/control-ui/skin-provider";
import { Toggle, ToggleGroup, type ToggleGroupProps } from "./toggle";

function renderGroup(props: ToggleGroupProps) {
  return renderToStaticMarkup(
    <ToggleGroup {...props}>
      <Toggle value="day">Day</Toggle>
      <Toggle value="week">Week</Toggle>
    </ToggleGroup>,
  );
}

const thumb = 'data-control-family="track-highlight"';

describe("Toggle anatomy", () => {
  test("keeps Toggle identity while sharing the Button recipe", () => {
    const html = renderToStaticMarkup(<Toggle defaultPressed>Bold</Toggle>);

    expect(html).toContain('data-control-ui="toggle"');
    expect(html).toContain('data-slot="root"');
    expect(html).toContain('data-slot="content"');
    expect(html).toContain('data-active="true"');
    expect(html).not.toContain('data-control-ui="button"');
  });

  test("stamps the shape for the shared Button recipe instead of leaking it to the DOM", () => {
    const html = renderToStaticMarkup(
      <Toggle shape="circle" iconOnly aria-label="Bold">
        B
      </Toggle>,
    );

    expect(html).toContain('data-shape="circle"');
    expect(html).not.toContain(' shape="circle"');
    expect(renderToStaticMarkup(<Toggle>Bold</Toggle>)).toContain('data-shape="default"');
  });

  test("emits group anatomy independently from its children", () => {
    const html = renderToStaticMarkup(
      <ToggleGroup>
        <Toggle value="bold">Bold</Toggle>
      </ToggleGroup>,
    );

    expect(html).toContain('data-control-ui="toggle"');
    expect(html).toContain('data-slot="group"');
    expect(html).toContain('data-slot="root"');
  });
});

describe("ToggleGroup sliding selection", () => {
  test("draws one thumb for a single-select group", () => {
    const html = renderGroup({ indicator: "slide", defaultValue: ["week"] });

    expect(html).toContain('data-track="slide"');
    expect(html.split(thumb)).toHaveLength(2);
    expect(html).not.toContain('data-track-item=""');
  });

  test("leaves a multi-select group painting each pressed item itself", () => {
    const html = renderGroup({ indicator: "slide", multiple: true, defaultValue: ["day", "week"] });

    expect(html).toContain('data-track="none"');
    expect(html).not.toContain(thumb);
    expect(html.match(/data-active="true"/g)).toHaveLength(2);
  });

  test("takes the skin default and lets the prop override it", () => {
    const skin = { id: "segmented", indicators: { "toggle-group": "slide" } } as const;
    const fromSkin = renderToStaticMarkup(
      <SkinProvider skin={skin}>
        <ToggleGroup defaultValue={["day"]}>
          <Toggle value="day">Day</Toggle>
        </ToggleGroup>
      </SkinProvider>,
    );
    const overridden = renderToStaticMarkup(
      <SkinProvider skin={skin}>
        <ToggleGroup indicator="none" defaultValue={["day"]}>
          <Toggle value="day">Day</Toggle>
        </ToggleGroup>
      </SkinProvider>,
    );

    expect(fromSkin).toContain('data-track="slide"');
    expect(fromSkin).toContain(thumb);
    expect(overridden).toContain('data-track="none"');
    expect(overridden).not.toContain(thumb);
  });
});
