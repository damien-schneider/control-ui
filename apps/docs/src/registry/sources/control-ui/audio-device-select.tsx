"use client";

import { MicIcon, Volume2Icon } from "lucide-react";
import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { createContext, use, useState } from "react";
import type { AudioDeviceSelectKnobStyle } from "@/components/control-ui/knob-contracts/audio-device-select-knobs";
import { cn } from "@/components/control-ui/lib/cn";
import { useSkinIcon } from "@/components/control-ui/skin-provider";
import { Button } from "@/components/control-ui/ui/button";
import type { SelectProps, SelectTriggerProps } from "@/components/control-ui/ui/select";
import { Select, SelectContent, SelectItem, SelectTrigger } from "@/components/control-ui/ui/select";
import { Text } from "@/components/control-ui/ui/typography";

export type AudioDevice = {
  deviceId: string;
  label: string;
  isDefault?: boolean;
  status?: "available" | "unavailable" | "permission-required";
};

export type AudioDevicePermission = "granted" | "prompt" | "denied";

export type AudioDeviceKind = "input" | "output";

const AUDIO_DEVICE_COPY = {
  input: {
    label: "Microphone",
    fallbackName: "Microphone",
    placeholder: "Select a microphone",
    noneLabel: "No microphone",
    empty: "No microphones found",
    disconnected: "This microphone is disconnected. Reconnect it or choose another device.",
  },
  output: {
    label: "Output",
    fallbackName: "Speaker",
    placeholder: "Select an output",
    noneLabel: "No output",
    empty: "No outputs found",
    disconnected: "This output is disconnected. Reconnect it or choose another device.",
  },
} as const satisfies Record<AudioDeviceKind, Record<string, string>>;

export type AudioDeviceSelectProps = Omit<SelectProps, "items" | "children"> & {
  devices: readonly AudioDevice[];
  kind?: AudioDeviceKind;
  loading?: boolean;
  permission?: AudioDevicePermission;
  onRequestPermission?: () => void | Promise<void>;
  allowNone?: boolean;
  noneLabel?: string;
  label?: string;
  loadingLabel?: string;
  unknownDeviceLabel?: string;
  /** Names a device the browser reports without a label, by its position in the list. */
  unnamedDeviceLabel?: (position: number) => string;
  disconnectedLabel?: (name: string) => string;
  error?: string | null;
  className?: string;
  style?: CSSProperties & AudioDeviceSelectKnobStyle;
  children?: ReactNode;
};

type AudioDeviceSelectContextValue = {
  kind: AudioDeviceKind;
  devices: readonly AudioDevice[];
  selected: AudioDevice | null;
  value: string | null;
  missing: boolean;
  loading: boolean;
  permission: AudioDevicePermission;
  disabled: boolean;
  allowNone: boolean;
  noneLabel: string;
  label: string;
  loadingLabel: string;
  unknownDeviceLabel: string;
  unnamedDeviceLabel: (position: number) => string;
  disconnectedLabel: (name: string) => string;
  error: string | null;
  onRequestPermission?: () => void | Promise<void>;
};

const AudioDeviceSelectContext = createContext<AudioDeviceSelectContextValue | null>(null);

function useAudioDeviceSelect() {
  const context = use(AudioDeviceSelectContext);
  if (!context) throw new Error("AudioDeviceSelect parts must be rendered inside AudioDeviceSelect.");
  return context;
}

function deviceLabel(device: AudioDevice, unnamedDeviceLabel: (position: number) => string, index = 0) {
  return device.label.trim() || unnamedDeviceLabel(index + 1);
}

export function AudioDeviceSelect({
  devices: reportedDevices,
  kind = "input",
  value,
  defaultValue,
  onValueChange,
  disabled = false,
  loading = false,
  permission = "granted",
  onRequestPermission,
  allowNone = false,
  noneLabel = AUDIO_DEVICE_COPY[kind].noneLabel,
  label = AUDIO_DEVICE_COPY[kind].label,
  loadingLabel = "Finding devices…",
  unknownDeviceLabel = "Unknown device",
  unnamedDeviceLabel = (position) => `${AUDIO_DEVICE_COPY[kind].fallbackName} ${position}`,
  disconnectedLabel = (name) => `${name} (disconnected)`,
  error = null,
  className,
  style,
  children,
  ...props
}: AudioDeviceSelectProps) {
  const [internalValue, setInternalValue] = useState<string | null>(() => defaultValue ?? null);
  const current = value === undefined ? internalValue : value;
  // Until the microphone is allowed, browsers report one placeholder per kind, with neither id nor label.
  const devices = reportedDevices.filter((device) => device.deviceId !== "");
  const connected = devices.find((device) => device.deviceId === current) ?? null;
  const [remembered, setRemembered] = useState<AudioDevice | null>(connected);
  if (connected && (remembered?.deviceId !== connected.deviceId || remembered?.label !== connected.label)) setRemembered(connected);
  const missing = current !== null && current !== "" && !connected && !loading;
  const selected = connected ?? (remembered?.deviceId === current ? remembered : null);

  function handleValueChange(next: string) {
    setInternalValue(next);
    onValueChange?.(next);
  }

  return (
    <AudioDeviceSelectContext.Provider
      value={{
        kind,
        devices,
        selected,
        value: current,
        missing,
        loading,
        permission,
        disabled,
        allowNone,
        noneLabel,
        label,
        loadingLabel,
        unknownDeviceLabel,
        unnamedDeviceLabel,
        disconnectedLabel,
        error,
        onRequestPermission,
      }}
    >
      <div
        data-control-ui="audio-device-select"
        data-control-family="audio-device-select"
        data-slot="root"
        className={cn("cui-audio-device-select grid min-w-0 grid-cols-[minmax(0,1fr)] gap-2", className)}
        style={style}
      >
        <Select value={current} onValueChange={handleValueChange} disabled={disabled || loading} {...props}>
          {children ?? (
            <>
              <AudioDeviceSelectTrigger />
              <AudioDeviceSelectContent />
              <AudioDeviceSelectStatus />
              <AudioDeviceSelectPermission />
            </>
          )}
        </Select>
      </div>
    </AudioDeviceSelectContext.Provider>
  );
}

export function AudioDeviceSelectTrigger({ children, className, ...props }: SelectTriggerProps) {
  const SpeakerGlyph = useSkinIcon("speaker", Volume2Icon);
  const MicrophoneGlyph = useSkinIcon("microphone", MicIcon);
  const context = useAudioDeviceSelect();
  return (
    <SelectTrigger
      data-control-ui="audio-device-select"
      data-slot="trigger"
      data-loading={context.loading ? "true" : undefined}
      data-permission={context.permission}
      data-missing={context.missing ? "true" : undefined}
      aria-label={context.label}
      aria-busy={context.loading || undefined}
      className={cn("w-full", className)}
      {...props}
    >
      {children ?? (
        <>
          {context.kind === "output" ? (
            <SpeakerGlyph aria-hidden="true" className="size-4 shrink-0" />
          ) : (
            <MicrophoneGlyph aria-hidden="true" className="size-4 shrink-0" />
          )}
          <AudioDeviceSelectValue />
        </>
      )}
    </SelectTrigger>
  );
}

export type AudioDeviceSelectValueProps = Omit<ComponentProps<"span">, "children"> & { placeholder?: string };

export function AudioDeviceSelectValue({ placeholder, className, ...props }: AudioDeviceSelectValueProps) {
  const context = useAudioDeviceSelect();
  let text = placeholder ?? AUDIO_DEVICE_COPY[context.kind].placeholder;
  if (context.selected) text = deviceLabel(context.selected, context.unnamedDeviceLabel, context.devices.indexOf(context.selected));
  if (context.allowNone && context.value === "") text = context.noneLabel;
  if (context.missing) {
    text = context.disconnectedLabel(
      context.selected ? deviceLabel(context.selected, context.unnamedDeviceLabel) : context.unknownDeviceLabel,
    );
  }
  if (context.loading) text = context.loadingLabel;
  return (
    <span data-control-ui="audio-device-select" data-slot="value" className={cn("min-w-0 truncate", className)} title={text} {...props}>
      {text}
    </span>
  );
}

export type AudioDeviceSelectContentProps = ComponentProps<typeof SelectContent> & {
  defaultLabel?: string;
  emptyLabel?: string;
  permissionLabel?: string;
};

export function AudioDeviceSelectContent({
  children,
  defaultLabel = "Default",
  emptyLabel,
  permissionLabel = "Allow microphone access to find devices",
  ...props
}: AudioDeviceSelectContentProps) {
  const context = useAudioDeviceSelect();
  const noDevicesLabel = emptyLabel ?? AUDIO_DEVICE_COPY[context.kind].empty;
  return (
    <SelectContent data-control-ui="audio-device-select" data-slot="content" {...props}>
      {children ?? (
        <>
          {context.allowNone ? <SelectItem value="">{context.noneLabel}</SelectItem> : null}
          {context.missing ? (
            <SelectItem value={context.value ?? ""} disabled>
              <AudioDeviceSelectValue />
            </SelectItem>
          ) : null}
          {context.devices.map((device, index) => (
            <AudioDeviceSelectItem
              key={device.deviceId}
              value={device.deviceId}
              label={deviceLabel(device, context.unnamedDeviceLabel, index)}
              disabled={device.status === "unavailable" || device.status === "permission-required"}
            >
              <span className="min-w-0 flex-1 truncate">{deviceLabel(device, context.unnamedDeviceLabel, index)}</span>
              {device.isDefault || device.deviceId === "default" ? (
                <Text size="caption" tone="muted" className="ms-3">
                  {defaultLabel}
                </Text>
              ) : null}
            </AudioDeviceSelectItem>
          ))}
          {context.devices.length === 0 && !context.missing && !context.allowNone ? (
            <SelectItem value="__audio-device-empty__" disabled>
              {context.permission === "granted" ? noDevicesLabel : permissionLabel}
            </SelectItem>
          ) : null}
        </>
      )}
    </SelectContent>
  );
}

export function AudioDeviceSelectItem(props: ComponentProps<typeof SelectItem>) {
  return <SelectItem data-control-ui="audio-device-select" data-slot="item" {...props} />;
}

export function AudioDeviceSelectPreview({ className, ...props }: ComponentProps<"div">) {
  return <div data-control-ui="audio-device-select" data-slot="preview" className={cn("min-w-0", className)} {...props} />;
}

export type AudioDeviceSelectStatusProps = Omit<ComponentProps<"p">, "style"> & {
  deniedLabel?: string;
  missingLabel?: string;
  style?: CSSProperties & AudioDeviceSelectKnobStyle;
};

export function AudioDeviceSelectStatus({
  className,
  deniedLabel = "Microphone access is blocked. Allow it in your browser’s site settings.",
  missingLabel,
  ...props
}: AudioDeviceSelectStatusProps) {
  const context = useAudioDeviceSelect();
  let message = context.error;
  if (!message && context.permission === "denied") message = deniedLabel;
  if (!message && context.missing) message = missingLabel ?? AUDIO_DEVICE_COPY[context.kind].disconnected;
  // stays mounted while empty so the message is announced when it appears
  return (
    <p
      data-control-ui="audio-device-select"
      data-control-family="audio-device-select"
      data-slot="status"
      role="status"
      className={cn("cui-audio-device-select", !message && "sr-only", className)}
      {...props}
    >
      {message}
    </p>
  );
}

export function AudioDeviceSelectPermission({ children = "Allow microphone access", onClick, ...props }: ComponentProps<typeof Button>) {
  const context = useAudioDeviceSelect();
  if (context.permission !== "prompt" || !context.onRequestPermission) return null;
  return (
    <Button
      data-control-ui="audio-device-select"
      data-slot="permission"
      variant="surface"
      size="md"
      disabled={context.disabled || context.loading}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) void context.onRequestPermission?.();
      }}
      {...props}
    >
      {children}
    </Button>
  );
}
