import { describe, expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { AudioDeviceSelect, type AudioDeviceSelectProps } from "./audio-device-select";

function shownValue(props: Pick<AudioDeviceSelectProps, "devices" | "value" | "permission" | "unnamedDeviceLabel">) {
  const html = renderToStaticMarkup(<AudioDeviceSelect {...props} />);
  return /data-control-ui="audio-device-select" data-slot="value"[^>]*>([^<]*)/.exec(html)?.[1];
}

describe("AudioDeviceSelect", () => {
  test("the placeholder a browser reports before permission is not a device", () => {
    const devices = [{ deviceId: "", label: "" }];

    expect(shownValue({ devices, value: "", permission: "prompt" })).toBe("Select a microphone");
  });

  test("a selected device that is gone still reads as disconnected", () => {
    expect(shownValue({ devices: [], value: "usb" })).toBe("Unknown device (disconnected)");
  });

  test("a device without a label is named in the host's language", () => {
    const devices = [
      { deviceId: "a", label: "Yeti" },
      { deviceId: "b", label: "" },
    ];

    expect(shownValue({ devices, value: "b" })).toBe("Microphone 2");
    expect(shownValue({ devices, value: "b", unnamedDeviceLabel: (position) => `Micro ${position}` })).toBe("Micro 2");
  });
});
