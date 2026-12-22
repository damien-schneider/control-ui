import { useState } from "react";
import { createRoot } from "react-dom/client";
import type { ControlUiSkin } from "../../components/control-ui/skin";
import { LiquidMetalSkinRuntime } from "../../src/registry/skin-packs/liquid-metal/liquid-metal-runtime";
import { SkinProvider } from "../../src/registry/skin-provider";
import { Button } from "../../src/registry/sources/control-ui/ui/button";

const lockedSkin: ControlUiSkin = { id: "acme", motion: "reduced", colorScheme: "light" };

function RootClaims() {
  const [mounted, setMounted] = useState({ page: true, panel: true });
  return (
    <>
      <button type="button" onClick={() => setMounted((current) => ({ ...current, page: !current.page }))}>
        Page provider
      </button>
      <button type="button" onClick={() => setMounted((current) => ({ ...current, panel: !current.panel }))}>
        Panel provider
      </button>
      {mounted.page && <SkinProvider skin={lockedSkin}>page</SkinProvider>}
      {mounted.panel && <SkinProvider skin={lockedSkin}>panel</SkinProvider>}
    </>
  );
}

function MetalControls() {
  return (
    <>
      <Button>Metal</Button>
      <Button variant="link">Link</Button>
      <div data-skin="refined">
        <Button>Nested skin</Button>
      </div>
      <LiquidMetalSkinRuntime />
    </>
  );
}

const root = document.getElementById("root");
if (root) createRoot(root).render(new URLSearchParams(location.search).get("kind") === "metal" ? <MetalControls /> : <RootClaims />);
